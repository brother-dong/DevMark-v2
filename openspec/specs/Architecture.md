Architecture: DevMark
## 1. Data Model
我们使用 TypeScript 定义书签结构：
- id: string (UUID)
- title: string
- url: string
- tags: string[]
- createdAt: number (timestamp)
- lastAccessed: number (timestamp)
## 2. State Management (Zustand)
创建一个 useBookmarkStore，包含：
- bookmarks: Bookmark[] (从 LocalStorage 初始化)
- addBookmark: (bookmark) => void
- removeBookmark: (id) => void
- updateLastAccessed: (id) => void
## 3. Search Logic (Fuse.js)
- 索引字段：title, tags
- 阈值 (Threshold)：0.4 (允许轻微拼写错误)
## 4. Storage Strategy
- 每次 Store 状态改变时，同步持久化到 localStorage.setItem('devmark-data', ...)。
## 5. Component Structure
- App.tsx: 根组件，监听全局快捷键 (Cmd+K)。
- SearchModal: 使用 Headless UI 的 Dialog 实现。
- SearchInput: 输入框，实时触发 Fuse.js 搜索。
- ResultList: 展示搜索结果，支持键盘导航。
- AddBookmarkModal: 独立的弹出式表单。
- BookmarkForm: 包含 URL、Title、Tags 的输入项及验证逻辑。
- Shared: 
- Kbd: 键盘快捷键提示小组件。