import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const rootDir = path.dirname(path.dirname(fileURLToPath(import.meta.url)));

export function createApp() {
  const app = express();

  // 健康检查：CI 与部署探活都用这个接口
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', service: 'jinjiu-rabbit' });
  });

  // 页面上的示例接口
  app.get('/api/greeting', (req, res) => {
    const name = typeof req.query.name === 'string' && req.query.name.trim() ? req.query.name.trim() : 'rabbit';
    res.json({ message: `你好，${name}！` });
  });

  // 根入口页：Pages 发布目录是仓库根，短地址需要跳到 public/ 下的应用页面
  app.get('/', (req, res) => {
    res.sendFile(path.join(rootDir, 'index.html'));
  });

  // 保证本地运行时 public/ 路径与 Pages 上一致
  app.use('/public', express.static(path.join(rootDir, 'public')));
  app.use(express.static(path.join(rootDir, 'public')));

  return app;
}
