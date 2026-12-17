# 微光圣言 Android 客户端（v0.8.0）构建与架构说明

## 1. 交付产物

| 项目 | 详情 |
| :--- | :--- |
| **正式签名 APK** | `releases/LightOfTheWord-v0.8.0-android.apk` |
| **应用包名 (Application ID)** | `uk.lampofword.app` |
| **应用名称（多语言自适应）** | 简体中文：`微光圣言` · 繁体/日文：`微光聖言` · 英文：`Light of the Word` · 韩文：`작은 빛의 말씀` |
| **版本信息** | `versionName = "0.8.0"` · `versionCode = 800` |
| **系统兼容性** | `minSdk = 23`（Android 6.0+） · `targetSdk = 35`（Android 15） |
| **安装包体积** | 约 `7.40 MB`（内置全部 754 篇五语经文典藏与伴读） |
| **权限声明（极简透明）** | 仅 `INTERNET`、`ACCESS_NETWORK_STATE`、`VIBRATE` 及 Android 9 以下兼容的 `WRITE_EXTERNAL_STORAGE (maxSdkVersion=28)`；无定位、通讯录、相机等敏感权限 |

---

## 2. 核心架构：离线极速阅读 + 远端实时 AI 伴读

为了保证 Android 版与 Web 版功能 100% 同源、零维护割裂，同时兼顾极小的 APK 体积与真正的离线体验，采用 **Next.js 静态离线导出 + Capacitor 7 Android 原生壳 + 生产后端直连** 架构：

1. **完全离线可用（0 Token / 0 网络延迟）**：
   - 754 篇五语经文与温暖伴读在打包时导出为单一静态数据集 `out/data/verses-full.json`，通过客户端详情路由 `/verses/detail?id=...` 毫秒级渲染，APK 瘦身超 75%。
   - 首页「今日寄语」、全库 754 篇防重复「换一句看看」、12 大专题筛选、搜索与分页、精美经文书签绘制/保存/分享、日夜主题与 5 种语言切换，在飞机模式或无网环境下均可完整使用。
2. **实时 AI 深度伴读与心灵陪伴**：
   - 「读懂圣经」(`/interpret`) 与「倾诉与分享」(`/counsel`) 通过 `src/lib/api.ts` 指向线上正式服务 `https://lampofword.uk/api/*`（支持 SSE 逐字流式输出与双层话题护栏）。
   - 线上后端已通过 `src/lib/cors.ts` 配置安全 CORS 白名单（支持 Capacitor Android WebView 来源 `https://localhost` 与 `capacitor://localhost`）。

---

## 3. 手机屏幕与 Android 规范专项适配

- **Material 3 底部常驻导航栏**（`src/components/MobileBottomNav.tsx`）：
  - 4 个核心入口（首页 / 经文典藏 / 读懂圣经 / 倾诉与分享），带 M3 选中胶囊指示器（Active Indicator Pill）、≥ 64px 触控高度、底部手势栏安全区（`safe-area-inset-bottom`）、轻触感反馈（Haptics）与软键盘弹起自动避让。
- **Android 顶部 App Bar 与二级页导航**（`src/components/Navigation.tsx`）：
  - 56px 紧凑顶栏 + 统一圆形热区操作图标；进入经文详情页时左侧自动切换为原生 `←` 返回箭头与上下文标题。
- **Android 系统行为深度集成**（`src/components/MobileAppBridge.tsx` & `LampMediaPlugin.java`）：
  - **日夜状态栏/导航栏联动**：切「晨曦暖卷 / 夜间烛光」时通过 `StatusBar` 与原生 `WindowInsetsControllerCompat` 同步切换系统状态栏与底部导航栏配色及图标深浅。
  - **硬件/手势返回键**：按 Android 规范分层处理（关闭已打开弹窗 → 详情页返回列表 → 子 Tab 返回首页 → 首页 2 秒内双击退出）。
  - **原生系统分享与 MediaStore 相册保存**：自研轻量原生插件 `LampMediaPlugin`，在 Android 10+ 零存储权限弹窗即可直接把高清经文书签保存到手机系统相册 `Pictures/LampOfWord/`，并支持一键调起 Android 系统分享面板（Share Sheet）发给微信/好友。
  - **Chrome Custom Tabs 打开外链**：自愿支持渠道链接通过原生浏览器层打开，不脱离应用。
  - **品牌图标与启动页**：基于方案一「圣堂深蓝 × 晨光金十字」生成全套 5 密度传统图标、圆形图标、Android 8+ Adaptive Icon 及 Android 12+ SplashScreen 启动页。

---

## 4. 手机安装说明

1. 将 `releases/LightOfTheWord-v0.8.0-android.apk` 通过数据线、微信文件传输助手、网盘或局域网传至 Android 手机。
2. 点击 APK 文件，按系统提示允许「安装未知来源应用」（部分国产 ROM 会弹出纯净模式提示，确认继续安装即可）。
3. 桌面将显示圣堂深蓝晨光金十字图标（中文系统名称为「微光圣言」，英文系统为「Light of the Word」）。

---

## 5. 本地一键重新打包 APK

本机已配置便携环境：
- JDK 21：`D:\tools\jdk-21`
- Android SDK（API 35）：`D:\tools\android-sdk`
- Android CLI：`C:\Users\gunze\AppData\AndroidCLI\android.exe`

后续修改前端或扩充经文后，在项目根目录执行一条命令即可完成静态导出、Capacitor 同步、图标刷新与签名 Release APK 构建：

```powershell
npm run android:apk
```

> **签名密钥备份提示**：正式 Release 签名密钥保存在本地未入库的 `android/keystore/lampofword-release.jks` 与 `android/keystore/release.properties` 中。请妥善离线备份该目录，以便未来新版本 APK 可直接覆盖升级安装（无需卸载旧版）。
