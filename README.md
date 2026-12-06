# 剧迹 · 我的短剧记录

一个移动端优先的短剧记录 PWA，用于管理作品、观看进度、评分、观看时间线、更新日历和统计数据。

## 本地预览

这是一个无构建依赖的静态网页应用。直接使用任意静态服务器打开项目根目录即可预览，例如：

```bash
python -m http.server 4173
```

然后访问 `http://localhost:4173/`。

## 数据说明

数据默认保存在浏览器本地存储中，支持在“我的”页面导入和导出 JSON 备份。

## GitHub Pages

推送到 `main` 分支后，GitHub Actions 会自动发布到 GitHub Pages。

## Android APK

推送包含 Android 封装代码的版本后，GitHub Actions 会构建 `juji-android-apk` 工件。下载其中的 `app-debug.apk` 即可安装到 Android 设备进行本地使用。应用内返回键会优先关闭弹窗，其次返回应用内上一层页面；在首页再次返回才退出应用。
