# gray-ui

面向 Vue 2、Vue 3 与 React 的基础组件库。详细的架构约束见根目录 [AGENT.md](AGENT.md)。

## 当前状态

项目已完成 monorepo 骨架初始化。首个纵向切片为设计 Token 与 `GButton`；在三端实现、文档、iframe demo、测试与发布流程全部贯通前，不新增稳定组件。

组件样式使用 SCSS 编写并发布编译后的 CSS；面向使用者的关键定制点通过稳定的 CSS Variables 提供。

## 包

- `@gray-ui/tokens`
- `@gray-ui/vue2`
- `@gray-ui/vue3`
- `@gray-ui/react`
