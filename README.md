# DeskWeave

[English](#deskweave) | [简体中文](#简体中文)

Maintainer: [gonwe](https://github.com/gonwe) · [Project standards](https://github.com/gonwe/gonwe/blob/main/PROJECT_STANDARDS.md)

A small, full-stack office administration project built with Vue 3, Koa and MongoDB. DeskWeave brings user, role, menu and department management together in one repository.

Originally developed as two separate projects; now consolidated for easier maintenance.

## Features

- User and department management
- Role and menu management
- JWT-based authentication and menu permission management
- Vue 3 / Element Plus administration interface
- Koa 2 REST API backed by MongoDB and Mongoose

## Project layout

```text
deskweave/
├── frontend/       # Vue 3, Vite 2, Element Plus
├── backend/        # Node.js, Koa 2, MongoDB
├── package.json    # Convenience commands
└── README.md
```

The frontend and backend retain their own package manifests and original documentation: [frontend](frontend/README.md) · [backend](backend/README.md).

## Local development

This is a legacy learning project, not a production-ready system. It uses older dependencies and authentication patterns. Use an isolated local environment and sample data only.

Start a local MongoDB instance, then install the two applications independently:

```bash
npm run setup
```

In two separate terminals at the repository root:

```bash
npm run dev:backend
```

```bash
npm run dev:frontend
```

The frontend dev server listens on http://localhost:8080 and proxies /api to http://localhost:3001. The backend's default MongoDB connection is configured in `backend/config/index.js` (database `oasystem`). The existing database requires suitable user, role, menu and counter records; this repository does not yet include a complete database seed or migration.

Build the frontend with:

```bash
npm run build
```

The build command produces frontend assets, not a complete production deployment. Production API routing and deployment configuration still need work.

## Status and security

This consolidation preserves the original source and dependencies. It is not a dependency upgrade, security review or new release. The JWT signing key is now read from `JWT_SECRET` (minimum 32 characters); development generates a temporary random key if unset. Set `MONGODB_URL` to override the local database URL. Request bodies are no longer logged. Legacy password hashing and incomplete authorization hardening remain. Existing tokens are invalid after this change; sign in again. It also contains an external mock API configuration. For local development, pass environment variables in the shell before starting the backend. Production requires an explicit JWT secret. Do not expose it to the internet or use real credentials or production data without addressing these issues. End-to-end execution has not been verified as part of this merge.

Original backend history remains in [general-admin-server](https://github.com/gonwe/general-admin-server); this repository retains the original frontend history and imports the backend source snapshot.

## License

[MIT](LICENSE)

## 简体中文

DeskWeave 是一个小型前后端分离的办公管理学习项目，采用 Vue 3、Element Plus、Koa 2 和 MongoDB。将原来的 general-admin 和 general-admin-server 整合到同一个仓库，便于统一维护。

### 功能

- 用户、部门、角色与菜单管理
- JWT 登录认证与菜单权限管理
- Vue 管理后台与 Koa REST API

### 本地运行

先启动本地 MongoDB，再执行 `npm run setup` 安装前后端依赖。分别在两个终端运行 `npm run dev:backend` 和 `npm run dev:frontend`。

前端默认端口 8080，后端默认端口 3001，开发环境通过 Vite 代理 /api。数据库连接配置在 `backend/config/index.js`，默认数据库 oasystem；目前没有完整的初始化数据脚本，需要准备相应的用户、角色、菜单与计数器记录。

运行 `npm run build` 构建前端。原有文档保留在 [frontend/README.md](frontend/README.md) 和 [backend/README.md](backend/README.md)。

### 项目状态

这是旧版学习项目的代码整合，不是依赖升级或生产可用性承诺。原有硬编码 JWT 签名配置、旧密码哈希方式、请求日志、权限校验与外部 Mock API 配置需要完善。请仅在隔离的本地环境中使用测试数据，不要直接部署到公网。尚未完成合并后的端到端运行测试。

前端历史保留在本仓库，后端历史保留在 [general-admin-server](https://github.com/gonwe/general-admin-server)，本次导入后端源码快照。

作者：[gonwe](https://github.com/gonwe)。许可证：[MIT](LICENSE)。

### 安全维护说明

JWT 密钥由环境变量 `JWT_SECRET` 配置（至少 32 字符），开发环境未配置时使用进程内随机密钥；生产模式必须显式配置。`MONGODB_URL` 可覆盖默认数据库连接。已停止记录请求体，并限制登录参数为字符串。更新后旧 token 失效，需要重新登录。旧密码哈希、默认密码与服务端权限校验仍需进一步整改，暂不建议公网部署。
