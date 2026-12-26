# 锈铁王冠 · The Rusted Crown

浏览器策略战棋游戏。项目页面和逻辑收录在 `index.html` 中，无需安装依赖。

## 运行

直接用现代浏览器打开 `index.html`。页面内的样式、字体和部分背景图已内嵌。

## 资源说明

`assets.zip` 中的 43 个文件已解压到 `assets/`。其中 42 个资源也以内嵌 `window.PACK` 的形式包含在 `index.html` 中；额外的 `ice.svg` 也一并保留。完整文件清单和用途见 [ASSETS.md](ASSETS.md)。

页面优先使用内嵌资源包，也支持从 `assets/` 目录读取文件。

## 字体

页面内嵌的 Ma Shan Zheng 字体带有上游授权声明，见 `index.html` 中的 `window.OFL`。

## 在线对战说明

页面代码包含在线对战连接逻辑；部署后是否可用取决于对应的在线服务是否仍然可访问。
