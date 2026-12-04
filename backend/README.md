# General Admin Server

[English](#general-admin-server) | [简体中文](#简体中文)

A lightweight office automation (OA) backend with REST APIs for users, menus, roles and departments. Built with Node.js, Koa 2, MongoDB/Mongoose, JWT, log4js and nodemon.

## Getting started

```bash
git clone https://github.com/gonwe/general-admin-server.git
cd general-admin-server
npm install
```

Set the MongoDB connection URL in `config/index.js`, for example:

```js
module.exports = {
  URL: "mongodb://127.0.0.1:27017/oasystem",
};
```

Run `npm run dev` for development (default: http://localhost:3000) or `npm run prd` for production using PM2.

## API overview

The documented API uses the `/api` prefix. Except login, requests require a JWT in the Authorization header (`Bearer <token>`).

| Resource | Endpoints (relative to resource path) |
| --- | --- |
| `/api/users` | POST /login, GET /list, GET /all/list, POST /delete, POST /operate, GET /getPermissions |
| `/api/menu` | GET /list, POST /operate |
| `/api/roles` | GET /list, GET /alllist, POST /operate, POST /update/permission |
| `/api/dept` | GET /list, GET /alllist, POST /operate, POST /update/permission |

User lists support pagination and filters; deletion is soft deletion. Menu lists are trees. Operate endpoints handle the relevant create/add, edit and delete actions. See the Chinese documentation below for endpoint details.

Frontend: [general-admin](https://github.com/gonwe/general-admin).

## License

[MIT](LICENSE).

## 简体中文

轻量级 OA 系统服务端，基于 **Node.js + Koa2 + MongoDB** 构建，提供用户管理、菜单管理、角色管理和部门管理等 RESTful API。

[![License](https://img.shields.io/badge/license-MIT-blue.svg)](./LICENSE)
[![Node.js](https://img.shields.io/badge/Node.js-%3E%3D12-green.svg)](https://nodejs.org/)
[![Koa2](https://img.shields.io/badge/Koa-2.x-black.svg)](https://koajs.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-4.x-brightgreen.svg)](https://www.mongodb.com/)

---

## 技术栈

| 技术 | 说明 |
|------|------|
| Node.js | JavaScript 运行时 |
| Koa2 | 轻量级 Web 框架 |
| MongoDB + Mongoose | 数据库与 ODM |
| jsonwebtoken | JWT 身份认证 |
| log4js | 日志记录 |
| nodemon | 开发热重载 |

---

## 安装与运行

### 1. 克隆项目

```bash
git clone https://github.com/gonwe/general-admin-server.git
cd general-admin-server
```

### 2. 安装依赖

```bash
npm install
```

### 3. 配置 MongoDB 连接

编辑 `config/index.js`，修改数据库连接地址：

```js
module.exports = {
  URL: "mongodb://127.0.0.1:27017/oasystem",
};
```

将 `mongodb://127.0.0.1:27017/oasystem` 替换为你本地的 MongoDB 连接字符串。

### 4. 启动开发服务

```bash
npm run dev
```

默认服务运行在 `http://localhost:3000`。

### 5. 生产环境

```bash
npm run prd
```

使用 PM2 守护进程运行。

---

## API 接口概览

所有接口统一前缀 `/api`，除登录接口外均需携带 JWT Token（Header: `Authorization: Bearer <token>`）。

### 用户管理 `/api/users`

| 方法 | 路径 | 说明 |
|------|------|------|
| POST | `/login` | 用户登录（无需 Token） |
| GET | `/list` | 用户列表（分页，支持按 userId / userName / state 筛选） |
| GET | `/all/list` | 全部用户（简化字段） |
| POST | `/delete` | 批量删除用户（软删除） |
| POST | `/operate` | 新增 (`action: "add"`) / 编辑 (`action: "edit"`) 用户 |
| GET | `/getPermissions` | 获取当前用户的菜单权限列表 |

### 菜单管理 `/api/menu`

| 方法 | 路径 | 说明 |
|------|------|------|
| GET | `/list` | 菜单列表（树形结构） |
| POST | `/operate` | 新增 (`action: "create"`) / 编辑 (`action: "edit"`) / 删除 (`action: "delete"`) 菜单 |

### 角色管理 `/api/roles`

| 方法 | 路径 | 说明 |
|------|------|------|
| GET | `/list` | 角色列表（分页） |
| GET | `/alllist` | 全部角色（简化字段） |
| POST | `/operate` | 新增 / 编辑 / 删除角色 |
| POST | `/update/permission` | 更新角色权限 |

### 部门管理 `/api/dept`

| 方法 | 路径 | 说明 |
|------|------|------|
| GET | `/list` | 部门列表（树形结构） |
| GET | `/alllist` | 全部部门（简化字段） |
| POST | `/operate` | 新增 / 编辑 / 删除部门 |
| POST | `/update/permission` | 更新部门权限 |

---

## 前端项目

配套前端管理界面：[gonwe/general-admin](https://github.com/gonwe/general-admin)

---

## License

MIT License. 详见 [LICENSE](./LICENSE) 文件。
