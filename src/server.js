import { createApp } from './app.js';

const port = Number(process.env.PORT ?? 3000);

createApp().listen(port, () => {
  console.log(`jinjiu-rabbit 已启动: http://localhost:${port}`);
});
