User Stories: DevMark

## Story #1: 全局搜索模态框 (The Search Modal)
As a 开发者, 
I want to 通过按下 Cmd+K 或 Ctrl+K 唤起一个搜索框, 
So that 我可以立即开始寻找我需要的文档。

### 验收标准 (Acceptance Criteria):
1. [ ] 默认状态下，模态框是隐藏的。
2. [ ] 按下 Cmd+K (Mac) 或 Ctrl+K (Windows/Linux) 时，弹出 SearchModal。
3. [ ] 模态框弹出后，输入框必须自动获取焦点 (Auto-focus)。
4. [ ] 按下 Esc 键或点击背景遮罩层，模态框关闭。
5. [ ] 使用 Headless UI 的 Dialog 组件以确保无障碍访问。

## Story #2: 书签录入表单 (Add Bookmark Form)
As a 开发者, 
I want to 点击“添加”按钮打开一个表单录入书签信息, 
So that 我可以将新的文档链接保存到本地。

### 验收标准 (Acceptance Criteria):
1. [ ] 点击主界面（或搜索框旁）的 “+” 按钮弹出 AddBookmarkModal。
2. [ ] 表单包含：标题 (Title)、URL、标签 (Tags，逗号分隔)。
3. [ ] 点击“保存”后，数据存入 LocalStorage 并在控制台打印成功日志。
4. [ ] 保存后自动关闭模态框。

## Story #3: 模糊搜索逻辑 (Fuzzy Search Logic)
**As a** 开发者, 
**I want to** 在搜索框输入关键词并停顿 300ms 后看到过滤后的结果, 
**So that** 我能快速定位到想要查看的文档。

### 验收标准 (Acceptance Criteria):
1. [ ] 集成 Fuse.js 进行模糊搜索，支持 `title` 和 `tags` 字段。
2. [ ] **防抖处理**：用户停止输入 300ms 后才执行搜索函数。
3. [ ] 搜索结果按相关度排序，并在 `ResultList` 中展示。
4. [ ] 如果搜索框为空，展示最近添加或最近访问的 10 条记录。
5. [ ] 支持键盘 `↑` `↓` 选择结果，按下 `Enter` 在新标签页打开 URL。