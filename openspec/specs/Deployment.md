# Deployment Specification: DevMark

## 1. 目标平台 (Target Platform)
- **托管服务**: Vercel (推荐，因其对 Vite 的原生支持及卓越的 CDN 性能)。
- **域名策略**: 自动生成预览链接，主分支部署到生产环境。

## 2. 构建规约 (Build Environment)
- **运行环境**: Node.js 20.x 或更高版本。
- **构建命令**: `npm run build`。
- **产物目录**: `dist/`。

## 3. 持续集成/持续部署 (CI/CD Pipeline)
- **自动化门禁**: 在正式部署前，必须自动运行 `@Testing.md` 中定义的所有测试。
- **质量检查**: 只有测试通过 (PASS) 且没有任何 Lint 错误的代码才能被允许合并到 `main` 分支。

## 4. 环境变量与安全 (Environment & Security)
- **HTTPS**: 强制执行 SSL。
- **缓存策略**: 静态资源（JS/CSS）配置强缓存。