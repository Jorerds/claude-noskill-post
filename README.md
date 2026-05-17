# claude code接入Qwen3.5plus大模型生成的论坛网站

由Qwen3.5plus大模型生成的一个基于 React + JSON Server 的论坛网站原型。
没有引入skill前端设计技能，设计风格单一

## 功能特性

- 用户注册/登录
- 发帖/回帖
- 分类/标签系统
- 点赞/收藏功能
- 个人中心

## 技术栈

**前端**

- React 18
- Vite
- React Router
- Zustand (状态管理)
- Tailwind CSS
- Axios
- date-fns (日期格式化)
- Lucide React (图标)

**后端模拟**

- JSON Server

## 快速开始

### 1. 安装依赖

```bash
# 安装根目录依赖
npm install

# 安装前端依赖
cd client
npm install
```

### 2. 启动开发服务器

```bash
# 方式一：同时启动前后端（推荐）
npm run dev

# 方式二：分别启动
# 终端 1: 启动 JSON Server
npm run server

# 终端 2: 启动前端
npm run client
```

### 3. 访问应用

- 前端：http://localhost:5173
- API: http://localhost:3001/api

## 默认账号

初始数据中包含一个测试账号：

- 邮箱：admin@example.com
- 密码：任意密码（演示用）

## 项目结构

```
.
├── client/                 # React 前端
│   ├── src/
│   │   ├── components/     # 可复用组件
│   │   ├── pages/          # 页面组件
│   │   ├── store/          # Zustand 状态管理
│   │   ├── utils/          # 工具函数
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
├── server/
│   ├── db.json             # JSON Server 数据库
│   ├── routes.json         # 路由配置
│   └── package.json
└── package.json
```

## API 端点

| 端点            | 方法               | 描述               |
| --------------- | ------------------ | ------------------ |
| /api/users      | GET, POST          | 用户列表/注册      |
| /api/posts      | GET, POST          | 帖子列表/创建      |
| /api/posts/:id  | GET, PATCH, DELETE | 帖子详情/更新/删除 |
| /api/comments   | GET, POST          | 评论列表/创建      |
| /api/categories | GET                | 分类列表           |
| /api/favorites  | GET, POST          | 收藏管理           |

## 注意事项

这是一个原型项目，使用 JSON Server 模拟后端 API。生产环境需要：

- 真实的后端服务（Node.js/Python/Go 等）
- 数据库（MongoDB/PostgreSQL/MySQL 等）
- 用户认证（JWT/OAuth 等）
- 文件上传功能
- 内容审核机制
