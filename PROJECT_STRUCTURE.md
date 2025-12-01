# 📁 项目结构说明

## 完整目录树

```
unite-hud/
├── dist/                          # 构建输出目录
│   ├── assets/                    # 静态资源
│   └── index.html                 # 生产版HTML
│
├── node_modules/                  # 依赖包
│
├── src/                           # 源代码目录
│   ├── components/                # 可复用组件
│   │   ├── Layout.tsx            # 主布局容器
│   │   └── Sidebar.tsx           # 左侧菜单栏
│   │
│   ├── pages/                     # 页面组件
│   │   ├── Home.tsx              # 主控台页面
│   │   ├── JarvisHUD.tsx         # JARVIS手势控制页面
│   │   ├── Analytics.tsx         # 数据分析页面
│   │   ├── System.tsx            # 系统监控页面
│   │   └── Settings.tsx          # 设置页面
│   │
│   ├── App.tsx                    # 应用根组件 & 路由配置
│   ├── main.tsx                   # 应用入口
│   ├── index.css                  # 全局样式 & Tailwind配置
│   └── vite-env.d.ts             # TypeScript类型声明
│
├── index.html                     # HTML模板
├── package.json                   # 项目配置 & 依赖
├── package-lock.json              # 依赖锁定文件
├── tsconfig.json                  # TypeScript配置
├── tsconfig.node.json             # Node环境TS配置
├── vite.config.ts                 # Vite构建配置
├── tailwind.config.js             # Tailwind CSS配置
├── postcss.config.js              # PostCSS配置
│
├── README.md                      # 项目说明
├── OPTIMIZATION.md                # 优化说明文档
├── USAGE_GUIDE.md                 # 使用指南
└── PROJECT_STRUCTURE.md           # 本文件
```

## 📂 核心目录说明

### `/src/components/` - 组件目录

**Layout.tsx**
- 主应用布局容器
- 包含Sidebar和内容区
- 使用React Router的 `<Outlet />` 渲染子路由
- 提供全局背景装饰

**Sidebar.tsx**
- 左侧导航菜单
- 可折叠设计
- 菜单配置化
- 路由激活状态高亮

### `/src/pages/` - 页面目录

每个页面都是独立的功能模块：

**Home.tsx** (主控台)
- 系统状态卡片
- 快速访问入口
- 实时时间显示
- 系统日志

**JarvisHUD.tsx** (手势控制)
- MediaPipe手势识别
- Three.js 3D渲染
- 摄像头视频流
- 可拖拽面板

**Analytics.tsx** (数据分析)
- 数据可视化
- 柱状图组件
- 数据表格
- 指标卡片

**System.tsx** (系统监控)
- 资源监控
- 实时数据刷新
- 进程列表
- 网络状态

**Settings.tsx** (设置)
- 主题切换
- Toggle开关
- 下拉选择
- 表单输入

## 🔧 配置文件说明

### package.json
```json
{
  "dependencies": {
    "react": "UI框架",
    "react-router-dom": "路由管理",
    "three": "3D渲染引擎",
    "@react-three/fiber": "Three.js React封装",
    "@mediapipe/tasks-vision": "手势识别",
    "lucide-react": "图标库",
    "tailwindcss": "CSS框架"
  }
}
```

### vite.config.ts
- Vite构建配置
- React插件配置
- 开发服务器设置

### tailwind.config.js
- Tailwind定制配置
- 颜色扩展
- 插件配置

### tsconfig.json
- TypeScript编译选项
- 路径映射
- 类型检查规则

## 📄 文档文件说明

| 文件 | 用途 |
|------|------|
| README.md | 项目概览、快速开始 |
| OPTIMIZATION.md | 优化内容详细说明 |
| USAGE_GUIDE.md | 用户使用指南 |
| PROJECT_STRUCTURE.md | 项目结构说明（本文件） |

## 🎨 样式组织

### index.css 结构

```css
@tailwind base;         /* Tailwind基础样式 */
@tailwind components;   /* Tailwind组件样式 */
@tailwind utilities;    /* Tailwind工具类 */

@layer base {
  /* 全局基础样式 */
  body { ... }
}

@layer utilities {
  /* 自定义工具类 */
  .scanlines { ... }
  .hologram-text { ... }
  .custom-scrollbar { ... }
  
  /* 动画定义 */
  @keyframes shimmer { ... }
  @keyframes scan { ... }
  ...
}
```

## 🚀 构建流程

### 开发模式
```
npm run dev
  ↓
Vite启动开发服务器
  ↓
热模块替换(HMR)
  ↓
浏览器自动刷新
```

### 生产构建
```
npm run build
  ↓
TypeScript编译检查
  ↓
Vite构建优化
  ↓
资源压缩与打包
  ↓
输出到 dist/
```

## 📦 依赖关系图

```
App.tsx (路由配置)
  │
  ├─→ Layout.tsx (布局容器)
  │     │
  │     ├─→ Sidebar.tsx (导航菜单)
  │     │
  │     └─→ <Outlet /> (页面内容)
  │           │
  │           ├─→ Home.tsx
  │           ├─→ JarvisHUD.tsx
  │           ├─→ Analytics.tsx
  │           ├─→ System.tsx
  │           └─→ Settings.tsx
  │
  └─→ main.tsx (应用入口)
```

## 🔄 数据流

```
用户交互
  ↓
React事件处理
  ↓
状态更新 (useState/useRef)
  ↓
组件重渲染
  ↓
DOM更新
  ↓
CSS动画触发
```

## 📊 组件职责划分

### 容器组件 (Container)
- `Layout.tsx` - 布局逻辑
- `App.tsx` - 路由逻辑

### 展示组件 (Presentational)
- `Sidebar.tsx` - 菜单展示
- 所有pages/* - 页面内容展示

### 功能组件 (Functional)
- `JarvisHUD.tsx` - 手势识别功能
- `System.tsx` - 系统监控功能

## 🎯 扩展建议

### 添加新功能模块
1. 在 `src/pages/` 创建新页面组件
2. 在 `App.tsx` 添加路由
3. 在 `Sidebar.tsx` 添加菜单项
4. （可选）添加新的工具组件到 `components/`

### 代码分割
```typescript
// 懒加载页面组件
const JarvisHUD = lazy(() => import('./pages/JarvisHUD'));
const Analytics = lazy(() => import('./pages/Analytics'));

// 使用Suspense包裹
<Suspense fallback={<Loading />}>
  <Routes>...</Routes>
</Suspense>
```

### 状态管理
如果应用变复杂，考虑引入：
- Redux Toolkit - 全局状态
- Zustand - 轻量状态管理
- React Query - 服务端状态

### 工具函数
建议创建 `src/utils/` 目录存放：
- 格式化函数
- 验证函数
- API调用
- 常量定义

## 🔍 代码规范

### 命名约定
- 组件文件：PascalCase (例: `Sidebar.tsx`)
- 工具函数：camelCase (例: `formatDate.ts`)
- 常量：UPPER_SNAKE_CASE (例: `API_URL`)
- CSS类：kebab-case (Tailwind自带)

### 文件组织
- 每个文件只导出一个主组件
- 相关类型定义在组件文件内
- 共享类型放在 `types/` 目录

### 导入顺序
```typescript
// 1. React相关
import React from 'react';
import { useState } from 'react';

// 2. 第三方库
import { Link } from 'react-router-dom';
import { Icon } from 'lucide-react';

// 3. 本地组件
import Sidebar from './components/Sidebar';

// 4. 样式
import './styles.css';
```

---

**最后更新**: 2024-12-01  
**维护者**: 开发团队

