# jinjiu-rabbit

最小可运行的初始工程：一个静态页面 + 两个 JSON 接口 + 自动化测试 + GitHub Actions CI。仅作为工程骨架，不含业务功能。

## 环境要求

- Node.js >= 20
- npm

## 快速开始

```bash
npm ci          # 安装依赖（本地首次可用 npm install）
npm start       # 启动服务，默认 http://localhost:3000
npm test        # 运行测试
```

可用 `PORT` 环境变量改端口：

```bash
PORT=8080 npm start
```

## 接口

| 方法 | 路径 | 说明 |
| --- | --- | --- |
| GET | `/` | 首页静态页面 |
| GET | `/api/health` | 健康检查，返回 `{"status":"ok","service":"jinjiu-rabbit"}` |
| GET | `/api/greeting?name=jinjiu` | 示例接口，返回一句问候 |

## 目录结构

```
src/app.js        Express 应用（静态目录与接口）
src/server.js     启动入口
public/           静态页面
test/app.test.js  node:test 自动化测试
.github/workflows/ci.yml  CI：安装依赖并跑测试
```

## 测试与 CI

测试使用 Node 内置的 `node --test`，通过随机端口起服务后用 `fetch` 断言接口与页面。

CI 在 push 到 `main` 或提交 PR 时触发：安装 Node 20、`npm ci`、`npm test`。

## 部署说明

GitHub Pages 的发布目录是仓库根目录，根目录的 `index.html` 是入口页，会自动跳到 `public/` 下的应用页面：

- 短地址：https://fanguoliang87.github.io/jinjiu-rabbit/
- 应用页面：https://fanguoliang87.github.io/jinjiu-rabbit/public/

本地运行时 `GET /` 同样返回入口页，`GET /public/` 返回应用页面，行为与线上一致。
