# 藤藤蛇大人官网

静态网站，双击 `index.html` 可本地预览。当前下载为 v1.9.14 测试版。

## 发布到 Smiren1/tts

1. 打开 [tts 仓库](https://github.com/Smiren1/tts)。
2. 将本目录内的文件和文件夹上传到仓库根目录，确保根目录直接包含 `index.html`、`styles.css`、`site.js`、`assets` 和 `downloads`。同时上传 `.nojekyll`。
3. 打开 Settings → Pages，在 Build and deployment 的 Source 选择 Deploy from a branch。
4. 选择 `main` 和 `/(root)`，保存并等待发布。
5. 访问 [网站地址](https://smiren1.github.io/tts/)。

参考 [GitHub Pages 官方指南](https://docs.github.com/en/pages/quickstart)。

## 更新下载包

1. 将新版本 ZIP 放入 `downloads`，使用版本号命名。
2. 修改 `index.html` 中下载按钮的链接和版本号。
3. 更新页面中的版本说明和测试状态。保留旧版本时注明已知问题。
4. 本地打开页面，检查下载链接和移动端布局，再上传修改的文件。

## 文件

- `index.html` 页面内容和下载链接
- `styles.css` 绿色主题与响应式布局
- `site.js` 导航位置提示
- `assets/snivy-theme.png` 双藤藤蛇透明插画
- `downloads/tengtengshe-v1.9.14.zip` 当前测试包
- `downloads/tengtengshe-v1.9.10.zip` 旧测试包，地下洞窟存在已知初始化问题
