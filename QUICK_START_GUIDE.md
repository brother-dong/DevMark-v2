# DevMark - 快速开始指南

## 📦 项目概述

DevMark 是一个轻量级的开发者书签管理工具，支持模糊搜索、键盘导航和本地存储。

## 🚀 本地开发

### 前置要求

- Node.js 20.x 或更高版本
- npm 或 yarn

### 安装依赖

```bash
npm install
```

### 运行开发服务器

```bash
npm run dev
```

访问 http://localhost:5173 查看应用。

### 运行测试

```bash
npm test
```

### 构建生产版本

```bash
npm run build
```

## 🎯 快捷键

- `Ctrl+K` / `Cmd+K`: 打开搜索框
- `Esc`: 关闭模态框
- `↑` / `↓`: 在搜索结果中导航
- `Enter`: 打开选中的书签

## 🔧 CI/CD 工作流

项目已配置 GitHub Actions 自动化工作流，当代码推送到 `main` 分支时：

1. ✅ 自动运行 `npm install` 安装依赖
2. ✅ 自动运行 `npm test` 执行所有测试
3. ✅ 自动运行 `npm run build` 构建项目
4. ✅ 验证构建产物
5. ✅ 上传构建产物

## 🌐 Vercel 部署

### 快速部署步骤

1. **准备 GitHub 仓库**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/your-username/DevMark-v2.git
   git push -u origin main
   ```

2. **登录 Vercel**
   - 访问 https://vercel.com
   - 使用 GitHub 账户登录

3. **导入项目**
   - 点击 "Add New..." → "Project"
   - 选择你的 DevMark 仓库
   - 点击 "Import"

4. **配置构建**
   - Framework: Vite
   - Build Command: `npm run build`
   - Output Directory: `dist`

5. **部署**
   - 点击 "Deploy" 按钮
   - 等待构建完成

### 自动部署

- 推送到 `main` 分支 → 自动部署到生产环境
- 创建 Pull Request → 自动创建预览部署

## 📁 项目结构

```
devmark/
├── src/
│   ├── components/       # React 组件
│   │   ├── search/      # 搜索相关组件
│   │   ├── bookmark/    # 书签相关组件
│   │   └── shared/      # 共享组件
│   ├── store/          # Zustand 状态管理
│   ├── types/          # TypeScript 类型定义
│   └── test/           # 测试配置
├── .github/
│   └── workflows/
│       └── ci.yml      # CI/CD 配置
├── public/             # 静态资源
└── package.json
```

## 🎨 技术栈

- **框架**: React 18 + TypeScript
- **构建工具**: Vite
- **状态管理**: Zustand
- **搜索**: Fuse.js
- **UI 动画**: Framer Motion
- **图标**: Lucide React
- **测试**: Vitest + React Testing Library
- **样式**: Tailwind CSS
- **模态框**: Headless UI

## 📝 开发规范

### 提交信息

使用语义化提交信息：

```
feat: 添加新功能
fix: 修复 bug
docs: 更新文档
style: 代码格式调整
refactor: 代码重构
test: 测试相关
chore: 构建/工具链相关
```

### 代码风格

- 使用 TypeScript 编写代码
- 遵循 ESLint 规则
- 组件使用 PascalCase 命名
- 工具函数使用 camelCase 命名

## 🔒 数据存储

所有数据存储在浏览器的 LocalStorage 中：

- 存储键: `devmark-storage`
- 数据格式: JSON

## 🐛 故障排查

### 构建失败

1. 检查 Node.js 版本是否为 20.x 或更高
2. 运行 `npm install` 重新安装依赖
3. 运行 `npm run build` 本地测试

### 测试失败

1. 运行 `npm test` 查看具体错误
2. 检查测试文件中的 mock 配置
3. 确保所有依赖版本正确

### 部署问题

1. 查看 Vercel 部署日志
2. 检查构建输出目录是否为 `dist`
3. 确认环境变量配置正确

## 📚 更多文档

- [部署指南](./VERCEL_DEPLOYMENT_GUIDE.md)
- [UI 风格指南](./openspec/specs/UI_Style_Guide.md)
- [测试规范](./openspec/specs/Testing.md)
- [架构文档](./openspec/specs/Architecture.md)

## 🆘 获取帮助

如有问题，请：

1. 查看项目文档
2. 检查 GitHub Issues
3. 联系维护者

---

**祝使用愉快！** 🎉
