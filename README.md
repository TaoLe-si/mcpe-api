# MCPE API Reference

这个仓库只负责发布 MCPE Mod Host 的静态函数表和开发声明文件。

## 目录

- site/index.html：可搜索的函数表页面
- site/app.js：函数签名、线程归属、错误与示例
- site/mcpe-api.d.ts：Node.js 模组开发声明文件
- site/mcpe-mod-schema.d.ts：mod.json 与 mod.lock 类型声明
- site/styles.css：页面样式

函数表当前是 0.1 Draft。它描述计划中的宿主契约，实际引擎实现需要匹配这些接口和 ABI 后才能发布稳定版本。

## GitHub Pages

仓库管理员需要在 Settings > Pages > Build and deployment 中选择 GitHub Actions 作为来源。工作流会在 main 分支的 site/ 内容变更时发布，也可以从 Actions 页面手动运行。

默认地址形如：

~~~text
https://taole-si.github.io/mcpe-api/
~~~

实际地址以仓库 Pages 设置显示的地址为准。仓库不保存个人访问令牌，部署使用 GitHub Pages 的工作流权限。

## 本地预览

在仓库根目录启动任意静态文件服务器，并把站点根目录设置为 site。页面不依赖 Node 构建步骤。
