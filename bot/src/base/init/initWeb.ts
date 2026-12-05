import express, { Express } from "express";
import fs from "fs";
import https from "https";
import path from "path";
import { config } from "../config";

export default async function initWeb(useHttps: boolean = config.useHttps): Promise<Express> {
  const app = express();
  const port = config.port;

  const publicDir = fs.existsSync(path.join(__dirname, "../public"))
    ? path.join(__dirname, "../public")
    : path.resolve(process.cwd(), "src/base/public");

  app.use(express.static(publicDir));
  app.use(express.json({ limit: "64kb" }));

  app.use((req, res, next) => {
    const origin = config.allowedOrigin || req.headers.origin;
    if (origin) {
      res.header("Access-Control-Allow-Origin", origin);
      res.header("Vary", "Origin");
    }
    res.header(
      "Access-Control-Allow-Headers",
      "Origin, X-Requested-With, Content-Type, Accept, X-Telegram-Init-Data"
    );
    res.header("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
    if (req.method === "OPTIONS") {
      res.sendStatus(204);
      return;
    }
    next();
  });

  if (useHttps) {
    const credentials = {
      key: fs.readFileSync(config.sslKeyPath, "utf8"),
      cert: fs.readFileSync(config.sslCertPath, "utf8"),
    };

    https.createServer(credentials, app).listen(port, () => {
      console.log(`Telegram Mini App server started with HTTPS on port ${port}`);
    });
  } else {
    app.listen(port, () => {
      console.log(`Telegram Mini App server started on port ${port}`);
    });
  }

  return app;
}
