# Geo AI Web - Creator Studio

一个专注于内容创作的现代 Web 应用。

## 功能特点

- **创作发布** - 富文本编辑器 + 实时手机预览
- **作品管理** - 列表、编辑、状态管理
- **数据分析** - 互动趋势、粉丝画像、热门作品统计
- **响应式设计** - 支持桌面和移动端

## 技术栈

- React 18 + TypeScript
- Vite 6
- Tailwind CSS 4
- React Router
- Lucide Icons
- Recharts (数据可视化)

## 快速开始

```bash
npm install
npm start
```

访问 http://localhost:3000 查看 Creator Studio。

## 项目结构

```
src/
├── creator/          # 主要 Creator 相关页面
│   ├── Layout.tsx
│   ├── Dashboard.tsx
│   ├── PostEditor.tsx
│   ├── PostList.tsx
│   ├── Analytics.tsx
│   ├── PhonePreview.tsx
│   └── NotFound.tsx
├── App.tsx
├── main.tsx
├── routes.tsx
└── ...
```

本项目已精简，只保留 Creator 核心功能。
