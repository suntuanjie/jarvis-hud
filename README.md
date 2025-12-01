# UNITE HUD System v2.0

一个现代化的、可扩展的 HUD 系统，采用左侧菜单栏 + 右侧内容区的布局设计。

## ✨ 主要特性

### 🎨 现代化UI设计
- **赛博朋克科技风格**：保持原有的青色(Cyan)主题，科技感十足
- **现代简洁字体**：使用系统默认字体栈，优化可读性
- **柔和阴影与圆角**：所有卡片和按钮都采用圆角设计和柔和阴影
- **流动动画**：渐变动画、扫描动画、悬停光效等
- **响应式设计**：完全自适应不同屏幕尺寸

### 📱 功能模块

#### 1. 主控台 (Home)
- 系统状态概览
- 实时数据卡片
- 快速访问入口
- 系统日志

#### 2. JARVIS HUD
- 手势控制的3D地球交互
- MediaPipe手势识别
- 实时视频背景
- 可拖拽的信息面板

#### 3. 数据分析 (Analytics)
- 数据可视化图表
- 实时指标监控
- 详细数据表格

#### 4. 系统监控 (System)
- CPU/内存/磁盘监控
- 网络状态
- 进程列表
- 系统信息

#### 5. 设置 (Settings)
- 主题切换
- 通知设置
- 安全配置
- 语言与区域

### 🎯 可扩展架构

项目采用标准的 React 架构，易于扩展：

```
src/
├── components/        # 可复用组件
│   ├── Layout.tsx    # 主布局
│   └── Sidebar.tsx   # 侧边栏菜单
├── pages/            # 页面组件
│   ├── Home.tsx
│   ├── JarvisHUD.tsx
│   ├── Analytics.tsx
│   ├── System.tsx
│   └── Settings.tsx
├── App.tsx           # 路由配置
└── index.css         # 全局样式
```

## 🚀 快速开始

### 安装依赖
```bash
npm install
```

### 启动开发服务器
```bash
npm run dev
```

### 构建生产版本
```bash
npm run build
```

## 📦 技术栈

- **React 18** - UI框架
- **TypeScript** - 类型安全
- **Vite** - 构建工具
- **React Router** - 路由管理
- **Tailwind CSS** - 样式框架
- **Three.js** - 3D渲染
- **React Three Fiber** - Three.js React封装
- **MediaPipe** - 手势识别
- **Lucide React** - 图标库

## 🎨 设计特点

### 颜色方案
- 主色调：Cyan (#00ffff)
- 辅助色：Blue (#0099ff)
- 背景色：深色主题 (Slate 900-950)
- 强调色：紫色、绿色、橙色等

### 动画效果
- **渐变流动**：背景渐变动画
- **扫描线**：科技感扫描效果
- **悬停光效**：鼠标悬停时的光晕效果
- **平滑过渡**：所有交互都有流畅的过渡动画

### 响应式设计
- 移动端优先
- 断点适配：sm, md, lg, xl
- 弹性布局
- 自适应内容

## 🔧 扩展指南

### 添加新菜单项

1. 在 `src/components/Sidebar.tsx` 中添加菜单项：

```typescript
const menuItems: MenuItem[] = [
  // ... 现有菜单
  { id: 'new-page', name: '新页面', path: '/new-page', icon: YourIcon },
];
```

2. 创建新页面组件 `src/pages/NewPage.tsx`

3. 在 `src/App.tsx` 中添加路由：

```typescript
<Route path="new-page" element={<NewPage />} />
```

### 自定义主题

在 `tailwind.config.js` 中修改主题配置，或在 `src/index.css` 中添加自定义样式。

## 📝 注意事项

- JARVIS HUD 页面需要摄像头权限
- 首次加载需要下载 MediaPipe 模型（约2MB）
- 推荐使用现代浏览器（Chrome, Edge, Firefox）
- 建议使用 HTTPS 环境以获得完整功能

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

## 📄 许可

MIT License

---

**UNITE HUD System** - 打造最佳的交互体验 🚀

