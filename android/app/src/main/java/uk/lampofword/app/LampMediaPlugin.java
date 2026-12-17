package uk.lampofword.app;

import android.content.ContentResolver;
import android.content.ContentValues;
import android.graphics.Color;
import android.media.MediaScannerConnection;
import android.net.Uri;
import android.os.Build;
import android.os.Environment;
import android.provider.MediaStore;
import android.util.Base64;
import android.view.View;
import android.view.Window;

import androidx.core.view.WindowCompat;
import androidx.core.view.WindowInsetsControllerCompat;

import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

import java.io.File;
import java.io.FileOutputStream;
import java.io.OutputStream;

/**
 * Native Android bridge for saving scripture keepsake cards directly into the system gallery
 * (MediaStore on Android 10+ with zero runtime storage permissions) and syncing system bars.
 */
@CapacitorPlugin(name = "LampMedia")
public class LampMediaPlugin extends Plugin {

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
}
