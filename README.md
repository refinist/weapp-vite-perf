# weapp-vite-perf

![weapp-vite Build & Watch Benchmark](./reports/benchmark.svg)

最小化、纯虚拟样本的 `weapp-vite@7.14.0` + `@wevu/compiler@7.14.0` 构建与 Dev Watch 性能基准测试仓库。

- **虚拟测试样本**：25 组嵌套插槽组件（150 个带 `<slot />` + `provide`/`inject` 的 Vue SFC，位于 `src/blocks/`）、26 个页面，以及 10 个共享纯 TS 工具模块（约 260 KB，位于 `src/shared/`）。
- **对比项**：
  - **SlotCtx Cache**：`@wevu/compiler` 侧 `nativeSlotContext` 共享模块静态分析结果缓存与冗余 AST 早停。
  - **Pipeline Perf**：`weapp-vite` 侧构建级 `realpath` 缓存、`syncDevGraph` 跨入口预热去重、`requireAnalysis` 前置短路、`summarizeImportPrefixes` 分块前缀缓存。
- **测试口径**：纯 Node.js CLI（未开微信开发者工具与热重载），`pnpm verify:output` 验证全部 `dist/` 产物文件 SHA-256 字节级完全一致。

## 快速运行

```bash
pnpm install
pnpm bench:compare   # 跑完整 5 组对比并更新 reports/benchmark.svg
pnpm verify:output   # 校验优化前后 dist/ 产物 SHA-256 一致性
```
