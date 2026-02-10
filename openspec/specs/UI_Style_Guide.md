# UI Style Guide: DevMark

## 1. 设计风格 (Design System)
- **风格定位**: 极简、现代、开发者友好（类似 Vercel 或 Linear 的风格）。
- **核心组件库**: 引入 **Shadcn UI** (基于 Radix UI)，确保组件的高可访问性和一致性。

## 2. 视觉元素 (Visual Tokens)
- **色调 (Palette)**: 
  - 背景色: 纯黑 (#000000) 或 极深灰 (#09090b)。
  - 主题色: 靛蓝色 (Indigo-500) 用于高亮。
- **圆角 (Radius)**: 统一使用 `rounded-lg` (8px)。
- **动效 (Animations)**: 使用 `Framer Motion` 处理模态框的淡入淡出和缩放效果。

## 3. 具体改进点
- **搜索框 (Search Bar)**: 
  - 增加毛玻璃效果 (Backdrop Blur)。
  - 选中项增加发光边框 (Ring offset)。
- **空状态 (Empty State)**: 
  - 增加一个精致的占位图标和渐变文字。
- **响应式**: 确保在不同尺寸的显示器上都有良好的居中表现。