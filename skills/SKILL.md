# 新增页面固定流程

参考实现：`src/features/api-demo/`、`src/routes/_authenticated/api-demo/`。

## 1. 确定路由

- 需要登录：`src/routes/_authenticated/<page>/index.tsx`
- 不需要登录：`src/routes/(auth)/<page>.tsx`
- `<page>` 用小写 kebab-case，例如 `api-demo`

路由文件只做三件事，不写业务 UI：

```tsx
import { createFileRoute } from '@tanstack/react-router'
import { PageName } from '@/features/<page>'

export const Route = createFileRoute('/_authenticated/<page>/')({
  component: PageName,
})
```

## 2. 新建页面组件

- 页面入口：`src/features/<page>/index.tsx`
- 子组件：`src/features/<page>/components/`
- 静态数据/类型：`src/features/<page>/data/`
- 布局固定为 `<Header>...</Header>` + `<Main>...</Main>`，参照现有页面
- 优先复用 `src/components/ui/`、`src/components/` 下已有组件，不重复造轮子

## 3. 加侧栏入口

- 菜单配置：`src/components/layout/data/sidebar-data.ts`，加 `title`、`url`、`icon`
- 文案必须同时加到：
  - `src/locales/lang/en_US/sidebar.json`
  - `src/locales/lang/zh_CN/sidebar.json`
- 代码里用 `t('<key>')`，不要写死中英文菜单名

## 4. 接接口

- 统一使用 `src/lib/api.ts` 的 `apiClient`，不要每页新建 axios 实例
- 接口地址走 `.env` 的 `VITE_API_BASE_URL`，同时更新 `.env.example`
- 不要在页面里硬编码后端域名

## 5. 生成路由树

`src/routeTree.gen.ts` 由 TanStack Router 插件自动生成，不要手动改。
新增路由后至少执行一次：

```bash
pnpm dev
```

或直接：

```bash
pnpm build
```

## 6. 验证

```bash
pnpm build
pnpm exec eslint src/features/<page> src/routes/_authenticated/<page> src/components/layout/data/sidebar-data.ts
```

构建通过、侧栏能进入页面、页面能正常请求接口，才算完成。
