import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT || 5173);
  const HOST = process.env.HOST || '127.0.0.1';

  app.use(express.json());

  // Wait, I will put the API logic in a separate router or inline here.
  // API Routes
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok' });
  });

  // Mock OpenAI scan proxy
  app.post('/api/scan', async (req, res) => {
    const { projectId } = req.body;
    // We will hook this up to our mock or real services later.
    // Return a mocked success for now.
    setTimeout(() => {
      res.json({ success: true, newLeads: Math.floor(Math.random() * 5) });
    }, 2000);
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, HOST, () => {
    console.log(`Server running on http://${HOST}:${PORT}`);
  });
}

startServer();
