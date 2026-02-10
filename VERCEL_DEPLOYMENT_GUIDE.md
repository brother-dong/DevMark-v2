# Vercel 部署指南

本文档提供了将 DevMark 项目部署到 Vercel 的详细步骤。

## 📋 前置要求

- GitHub 账户
- Vercel 账户（可以使用 GitHub 账户登录）
- 项目已推送到 GitHub 仓库

## 🚀 部署步骤

### 步骤 1: 准备 GitHub 仓库

1. 确保你的项目代码已推送到 GitHub 仓库
2. 确保仓库包含以下文件：
   - `package.json`
   - `vite.config.ts`
   - `tsconfig.json`
   - `.github/workflows/ci.yml`（CI/CD 配置）

### 步骤 2: 登录 Vercel

1. 访问 [Vercel 官网](https://vercel.com)
2. 点击 "Sign Up" 或 "Login"
3. 选择 "Continue with GitHub" 使用 GitHub 账户登录
4. 授权 Vercel 访问你的 GitHub 仓库

### 步骤 3: 导入项目

1. 登录后，点击 "Add New..." 按钮
2. 选择 "Project"
3. 在 "Import Git Repository" 部分：
   - 找到你的 DevMark 项目仓库
   - 点击 "Import" 按钮

### 步骤 4: 配置项目设置

#### 4.1 基本设置

- **Project Name**: 输入项目名称（例如：devmark）
- **Framework Preset**: 选择 "Vite"
- **Root Directory**: 保持默认（`./`）

#### 4.2 构建设置

Vercel 会自动检测 Vite 配置，但请确认以下设置：

```
Build Command: npm run build
Output Directory: dist
Install Command: npm install
```

#### 4.3 环境变量

本项目不需要额外的环境变量，可以跳过此步骤。

### 步骤 5: 部署配置

#### 5.1 构建优化

在项目设置中，可以配置以下优化：

1. **Node.js Version**: 设置为 `20.x` 或更高
   - 进入 `Settings` → `General` → `Node.js Version`
   - 选择 `20.x`

2. **Caching**: Vercel 会自动缓存 `node_modules`

#### 5.2 域名设置

1. 默认域名：`https://your-project-name.vercel.app`
2. 可以在 `Settings` → `Domains` 中添加自定义域名

### 步骤 6: 启动部署

1. 点击 "Deploy" 按钮
2. 等待构建和部署完成（通常需要 1-2 分钟）
3. 部署成功后，会显示一个可访问的 URL

## 🔄 自动部署

Vercel 会自动触发部署的场景：

- **推送到 main 分支**: 自动部署到生产环境
- **创建 Pull Request**: 自动创建预览部署
- **推送到其他分支**: 自动创建预览部署

## 📊 监控部署

### 查看部署状态

1. 登录 Vercel Dashboard
2. 选择你的项目
3. 在 "Deployments" 标签页查看所有部署历史

### 查看部署日志

1. 点击具体的部署记录
2. 可以查看构建日志、错误信息等

## 🔧 故障排查

### 常见问题

#### 1. 构建失败

**可能原因**:
- 依赖安装失败
- TypeScript 类型错误
- 构建命令错误

**解决方案**:
1. 检查 `package.json` 中的 `scripts` 配置
2. 本地运行 `npm run build` 确认构建成功
3. 查看构建日志定位具体错误

#### 2. 测试失败

**可能原因**:
- CI/CD 工作流中的测试未通过
- 依赖版本不匹配

**解决方案**:
1. 本地运行 `npm test` 确认测试通过
2. 检查 GitHub Actions 工作流日志
3. 确保所有依赖版本一致

#### 3. 部署后页面空白

**可能原因**:
- 路由配置问题
- 静态资源路径错误

**解决方案**:
1. 检查 `vite.config.ts` 中的 `base` 配置
2. 确认所有资源路径正确
3. 查看浏览器控制台错误信息

## 🎯 最佳实践

### 1. 分支管理

- **main 分支**: 生产环境
- **develop 分支**: 开发环境
- **feature/* 分支**: 功能开发

### 2. 部署流程

```
开发 → 提交到 feature/* → 创建 PR → 自动预览部署 → 合并到 main → 自动生产部署
```

### 3. 性能优化

- 启用 Vercel 的 CDN 缓存
- 配置静态资源缓存策略
- 使用 Vercel Analytics 监控性能

### 4. 安全设置

- 启用 HTTPS（Vercel 默认启用）
- 配置环境变量保护敏感信息
- 定期更新依赖包

## 📚 相关资源

- [Vercel 官方文档](https://vercel.com/docs)
- [Vite 部署指南](https://vitejs.dev/guide/deployment.html)
- [GitHub Actions 文档](https://docs.github.com/en/actions)

## 🆘 获取帮助

如果遇到问题，可以：

1. 查看 [Vercel 支持文档](https://vercel.com/support)
2. 搜索 [Vercel 社区论坛](https://github.com/vercel/vercel/discussions)
3. 查看 GitHub Issues 中的相关问题

---

**注意**: 确保在部署前所有测试都通过，并且构建在本地成功运行。
