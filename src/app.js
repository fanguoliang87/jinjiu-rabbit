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

  app.use(express.static(path.join(rootDir, 'public')));

  return app;
}
