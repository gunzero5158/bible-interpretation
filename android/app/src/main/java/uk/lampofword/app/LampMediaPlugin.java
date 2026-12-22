package uk.lampofword.app;

import android.content.ContentResolver;
import android.content.ContentValues;
import android.content.Intent;
import android.content.pm.PackageInfo;
import android.content.pm.PackageManager;
import android.graphics.Color;
import android.media.MediaScannerConnection;
import android.net.Uri;
import android.os.Build;
import android.os.Environment;
import android.provider.MediaStore;
import android.provider.Settings;
import android.util.Base64;
import android.view.View;
import android.view.Window;

import androidx.core.content.FileProvider;
import androidx.core.view.WindowCompat;
import androidx.core.view.WindowInsetsControllerCompat;

import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

import java.io.BufferedInputStream;
import java.io.File;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

/**
 * Native Android bridge for:
 * - Saving scripture keepsake cards directly into the system gallery (MediaStore on Android 10+)
 * - Syncing system status/navigation bar appearance with light/dark theme
 * - Reading installed app version metadata and performing in-app APK download & install
 */
@CapacitorPlugin(name = "LampMedia")
public class LampMediaPlugin extends Plugin {

    private final ExecutorService downloadExecutor = Executors.newSingleThreadExecutor();
    private volatile File lastDownloadedApk = null;

    @PluginMethod
    public void getAppInfo(PluginCall call) {
        try {
            PackageManager pm = getContext().getPackageManager();
            String pkg = getContext().getPackageName();
            PackageInfo info = pm.getPackageInfo(pkg, 0);

            long versionCode = Build.VERSION.SDK_INT >= Build.VERSION_CODES.P
                ? info.getLongVersionCode()
                : info.versionCode;

            JSObject result = new JSObject();
            result.put("packageName", pkg);
            result.put("versionName", info.versionName != null ? info.versionName : "0.0.0");
            result.put("versionCode", versionCode);
            result.put("canRequestPackageInstalls", canInstallPackages());
            call.resolve(result);
        } catch (Exception ex) {
            call.reject("Failed to read app info: " + ex.getMessage(), ex);
        }
    }

    @PluginMethod
    public void openInstallSettings(PluginCall call) {
        try {
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                Intent intent = new Intent(Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES);
                intent.setData(Uri.parse("package:" + getContext().getPackageName()));
                intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                getContext().startActivity(intent);
            }
            call.resolve();
        } catch (Exception ex) {
            call.reject("Failed to open install settings: " + ex.getMessage(), ex);
        }
    }

    @PluginMethod
    public void installDownloadedApk(PluginCall call) {
        try {
            File apk = lastDownloadedApk;
            String fileName = call.getString("fileName");
            if ((apk == null || !apk.exists()) && fileName != null && !fileName.isEmpty()) {
                File dir = getContext().getExternalFilesDir(Environment.DIRECTORY_DOWNLOADS);
                if (dir != null) {
                    apk = new File(dir, new File(fileName).getName());
                }
            }

            if (apk == null || !apk.exists() || apk.length() == 0) {
                call.reject("Downloaded APK file not found");
                return;
            }

            if (!canInstallPackages()) {
                JSObject res = new JSObject();
                res.put("installed", false);
                res.put("needsPermission", true);
                call.resolve(res);
                return;
            }

            launchApkInstaller(apk);
            JSObject res = new JSObject();
            res.put("installed", true);
            res.put("needsPermission", false);
            call.resolve(res);
        } catch (Exception ex) {
            call.reject("Failed to launch APK installer: " + ex.getMessage(), ex);
        }
    }

    @PluginMethod
    public void downloadAndInstallApk(PluginCall call) {
        final String rawUrl = call.getString("url");
        final String rawFileName = call.getString("fileName", "lampofword-update.apk");
        final String safeFileName = new File(rawFileName).getName().replaceAll("[^a-zA-Z0-9._-]", "_");

        if (rawUrl == null || (!rawUrl.startsWith("https://") && !rawUrl.startsWith("http://"))) {
            call.reject("Invalid APK download URL");
            return;
        }

        downloadExecutor.execute(() -> {
            HttpURLConnection conn = null;
            File outFile = null;
            File tmpFile = null;
            try {
                File downloadsDir = getContext().getExternalFilesDir(Environment.DIRECTORY_DOWNLOADS);
                if (downloadsDir == null) {
                    call.reject("App download directory unavailable");
                    return;
                }
                if (!downloadsDir.exists() && !downloadsDir.mkdirs()) {
                    call.reject("Failed to create download directory");
                    return;
                }

                // Clean older update APKs to keep storage tidy
                File[] existingFiles = downloadsDir.listFiles();
                if (existingFiles != null) {
                    for (File f : existingFiles) {
                        if (f.getName().endsWith(".apk") || f.getName().endsWith(".apk.tmp")) {
                            //noinspection ResultOfMethodCallIgnored
                            f.delete();
                        }
                    }
                }

                outFile = new File(downloadsDir, safeFileName);
                tmpFile = new File(downloadsDir, safeFileName + ".tmp");

                // Follow up to 5 HTTP redirects manually (handles cross-protocol redirects cleanly)
                String currentUrl = rawUrl;
                int responseCode = -1;
                for (int i = 0; i < 5; i++) {
                    URL url = new URL(currentUrl);
                    conn = (HttpURLConnection) url.openConnection();
                    conn.setConnectTimeout(15000);
                    conn.setReadTimeout(30000);
                    conn.setInstanceFollowRedirects(false);
                    conn.setRequestProperty("User-Agent", "LampOfWord-Android-Updater");
                    conn.connect();
                    responseCode = conn.getResponseCode();
                    if (responseCode == HttpURLConnection.HTTP_MOVED_PERM
                        || responseCode == HttpURLConnection.HTTP_MOVED_TEMP
                        || responseCode == HttpURLConnection.HTTP_SEE_OTHER
                        || responseCode == 307
                        || responseCode == 308) {
                        String location = conn.getHeaderField("Location");
                        conn.disconnect();
                        conn = null;
                        if (location == null || location.isEmpty()) break;
                        currentUrl = new URL(url, location).toString();
                        continue;
                    }
                    break;
                }

                if (conn == null || responseCode != HttpURLConnection.HTTP_OK) {
                    call.reject("Download failed with HTTP " + responseCode);
                    return;
                }

                long totalBytes = Build.VERSION.SDK_INT >= Build.VERSION_CODES.N
                    ? conn.getContentLengthLong()
                    : conn.getContentLength();

                try (InputStream in = new BufferedInputStream(conn.getInputStream());
                     FileOutputStream out = new FileOutputStream(tmpFile)) {
                    byte[] buffer = new byte[16384];
                    long downloaded = 0;
                    int lastPercent = -1;
                    long lastNotifyAt = 0;
                    int read;

                    while ((read = in.read(buffer)) != -1) {
                        out.write(buffer, 0, read);
                        downloaded += read;

                        long now = System.currentTimeMillis();
                        int percent = totalBytes > 0
                            ? (int) Math.min(100, (downloaded * 100L) / totalBytes)
                            : -1;

                        if ((percent != lastPercent && (percent == 100 || now - lastNotifyAt >= 120))
                            || (percent == -1 && now - lastNotifyAt >= 300)) {
                            lastPercent = percent;
                            lastNotifyAt = now;
                            JSObject progress = new JSObject();
                            progress.put("downloadedBytes", downloaded);
                            progress.put("totalBytes", totalBytes);
                            progress.put("percent", percent);
                            notifyListeners("apkDownloadProgress", progress);
                        }
                    }
                    out.flush();
                }

                if (totalBytes > 0 && tmpFile.length() != totalBytes) {
                    //noinspection ResultOfMethodCallIgnored
                    tmpFile.delete();
                    call.reject("Incomplete APK download");
                    return;
                }

                if (!tmpFile.renameTo(outFile)) {
                    call.reject("Failed to finalize downloaded APK");
                    return;
                }

                lastDownloadedApk = outFile;

                boolean needsPermission = !canInstallPackages();
                if (!needsPermission) {
                    final File readyApk = outFile;
                    getActivity().runOnUiThread(() -> {
                        try {
                            launchApkInstaller(readyApk);
                        } catch (Exception ignored) {
                            // UI still offers retry install button
                        }
                    });
                }

                JSObject result = new JSObject();
                result.put("downloaded", true);
                result.put("fileName", safeFileName);
                result.put("needsPermission", needsPermission);
                result.put("sizeBytes", outFile.length());
                call.resolve(result);
            } catch (Exception ex) {
                if (tmpFile != null && tmpFile.exists()) {
                    //noinspection ResultOfMethodCallIgnored
                    tmpFile.delete();
                }
                call.reject("APK download error: " + ex.getMessage(), ex);
            } finally {
                if (conn != null) {
                    conn.disconnect();
                }
            }
        });
    }

    private boolean canInstallPackages() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            return getContext().getPackageManager().canRequestPackageInstalls();
        }
        return true;
    }

    private void launchApkInstaller(File apkFile) {
        Uri apkUri = FileProvider.getUriForFile(
            getContext(),
            getContext().getPackageName() + ".fileprovider",
            apkFile
        );
        Intent intent = new Intent(Intent.ACTION_VIEW);
        intent.setDataAndType(apkUri, "application/vnd.android.package-archive");
        intent.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
        intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
        getContext().startActivity(intent);
    }

    @PluginMethod
    public void saveImageToGallery(PluginCall call) {
        String base64Data = call.getString("base64Data");
        String fileName = call.getString("fileName", "lampofword-card.png");
        String albumName = call.getString("albumName", "LampOfWord");

        if (base64Data == null || base64Data.isEmpty()) {
            call.reject("Missing base64 image data");
            return;
        }

        try {
            byte[] imageBytes = Base64.decode(base64Data, Base64.DEFAULT);
            Uri savedUri;

            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
                ContentResolver resolver = getContext().getContentResolver();
                ContentValues values = new ContentValues();
                values.put(MediaStore.Images.Media.DISPLAY_NAME, fileName);
                values.put(MediaStore.Images.Media.MIME_TYPE, "image/png");
                values.put(
                    MediaStore.Images.Media.RELATIVE_PATH,
                    Environment.DIRECTORY_PICTURES + File.separator + albumName
                );
                values.put(MediaStore.Images.Media.IS_PENDING, 1);

                savedUri = resolver.insert(MediaStore.Images.Media.EXTERNAL_CONTENT_URI, values);
                if (savedUri == null) {
                    call.reject("Failed to create MediaStore entry");
                    return;
                }

                try (OutputStream out = resolver.openOutputStream(savedUri)) {
                    if (out == null) {
                        call.reject("Failed to open output stream");
                        return;
                    }
                    out.write(imageBytes);
                    out.flush();
                }

                values.clear();
                values.put(MediaStore.Images.Media.IS_PENDING, 0);
                resolver.update(savedUri, values, null, null);
            } else {
                File picturesDir = new File(
                    Environment.getExternalStoragePublicDirectory(Environment.DIRECTORY_PICTURES),
                    albumName
                );
                if (!picturesDir.exists() && !picturesDir.mkdirs()) {
                    picturesDir = getContext().getExternalFilesDir(Environment.DIRECTORY_PICTURES);
                }
                File outFile = new File(picturesDir, fileName);
                try (FileOutputStream fos = new FileOutputStream(outFile)) {
                    fos.write(imageBytes);
                    fos.flush();
                }
                MediaScannerConnection.scanFile(
                    getContext(),
                    new String[]{outFile.getAbsolutePath()},
                    new String[]{"image/png"},
                    null
                );
                savedUri = Uri.fromFile(outFile);
            }

            JSObject result = new JSObject();
            result.put("saved", true);
            result.put("uri", savedUri.toString());
            call.resolve(result);
        } catch (Exception ex) {
            call.reject("Failed to save image to gallery: " + ex.getMessage(), ex);
        }
    }

    @PluginMethod
    public void setSystemBarsAppearance(PluginCall call) {
        final boolean isDark = Boolean.TRUE.equals(call.getBoolean("isDark", false));
        final String statusHex = call.getString("statusBarColor", isDark ? "#0e131e" : "#f8f4eb");
        final String navHex = call.getString("navigationBarColor", isDark ? "#0e131e" : "#f8f4eb");

        getActivity().runOnUiThread(() -> {
            try {
                Window window = getActivity().getWindow();
                if (window != null) {
                    int statusColor = Color.parseColor(statusHex);
                    int navColor = Color.parseColor(navHex);
                    window.setStatusBarColor(statusColor);
                    window.setNavigationBarColor(navColor);

                    View decorView = window.getDecorView();
                    WindowInsetsControllerCompat controller =
                        WindowCompat.getInsetsController(window, decorView);
                    if (controller != null) {
                        controller.setAppearanceLightStatusBars(!isDark);
                        controller.setAppearanceLightNavigationBars(!isDark);
                    }
                }
                call.resolve();
            } catch (Exception ex) {
                call.reject("Failed to update system bars: " + ex.getMessage(), ex);
            }
        });
    }

    @Override
    protected void handleOnDestroy() {
        downloadExecutor.shutdownNow();
        super.handleOnDestroy();
    }
}
