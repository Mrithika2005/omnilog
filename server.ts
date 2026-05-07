import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { omnilog } from './src/omnilog/core';
import firebaseConfig from './firebase-applet-config.json';
import { LogLayer, LogLevel } from "./src/omnilog/core";

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Initialize engine with internal config for this bridge instance
  omnilog.init({
    projectId: 'omnilog-bridge',
    firebaseConfig
  });

  app.use(express.json());

  // API Route for universal logging (Python, Ruby, Go, etc.)
  app.post("/api/logs", async (req, res) => {
    try {
      const { projectId, layer, level, message, metadata, source } = req.body;
      
      if (!message) {
        return res.status(400).json({ error: "Missing required field: message" });
      }

      await omnilog.log(
        layer || LogLayer.UNKNOWN,
        level || LogLevel.INFO,
        message,
        metadata || {},
        source || 'api-bridge-external'
      );

      res.status(201).json({ status: "ok" });
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  // Serve Minimal Status Console
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    process.stdout.write(`Omnilog Bridge Engine Active on port ${PORT}\n`);
  });
}

startServer();
