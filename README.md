# 筑境 · 住宅设计工作室

[查看住宅](https://wdrfhx.dev/) · [试开入户门](https://wdrfhx.dev/#entry) · [室内漫游](https://wdrfhx.dev/#tour) · [我的设计](https://wdrfhx.dev/#edit)

在平面图上画房间、调整尺寸、添加门窗和家具，再切换到立体图或进入室内查看。三维视图需要 WebGL 2。设计结果用于方案讨论，施工前请由专业人员复核。

点击门扇开关房门。漫游时可通过「房门」菜单走到门前，也可以面向附近的门按 E。选中平面图上的门可设置参观时的默认状态。

主页展示公开方案。个人草稿保存在当前浏览器，换设备前请导出 JSON 备份。分享链接包含户型快照，持有链接的人可以查看和转发。

## 发布

本仓库保存网站的静态发布文件。用经过验证的新构建完整替换 `public/`，随后运行 `npm ci` 和 `npm run build`。推送到 `main` 后，GitHub Actions 将 `dist/` 自动发布到 GitHub Pages。

[模型和材质来源](public/ASSETS.txt) · [第三方软件许可](public/THIRD-PARTY-LICENSES.txt)
