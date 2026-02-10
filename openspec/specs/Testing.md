# Testing Specification: DevMark

## 1. 测试环境 (Test Environment)
- **框架**: Vitest
- **工具**: React Testing Library
- **目标**: 确保核心逻辑（搜索、数据处理、存储）的 100% 准确性。

## 2. 单元测试：数据处理 (Unit Tests: Data Processing)
针对 `store` 中的书签添加逻辑，必须通过以下测试用例：
- **标签清洗**: 输入 `" React ,  Hooks "` 应被处理为 `["React", "Hooks"]`。
- **标签去重**: 输入 `"React, React, JS"` 应被处理为 `["React", "JS"]`。
- **空值过滤**: 输入 `"React, , JS"` 不应包含空字符串。

## 3. 集成测试：搜索与防抖 (Integration Tests: Search & Debounce)
针对 `SearchModal` 组件：
- **防抖验证**: 用户输入字符后，在 300ms 内不应触发搜索函数；300ms 后必须触发。
- **权重验证**: 同时匹配 `title` 和 `tags` 时，`tags` 匹配项应排在更前面。
- **空状态**: 清空搜索框后，应恢复显示最近的 10 条记录。

## 4. 自动化要求
- 所有测试用例需支持通过 `npm test` 一键运行。
