import "./env-resolution.js";

import { readdir } from "node:fs/promises";
import http from "node:http";

import config from "config";
import cors from "cors";
import express from "express";

import { APP_ROUTER } from "./routes/index.js";
import { LogField, LOGGER } from "./shared/logging/index.js";

let isShuttingDown = false;

function closeHttpServer(server: http.Server): Promise<void> {
  return new Promise((resolve) => {
    server.close(() => {
      resolve();
    });
  });
}

async function gracefulShutdown(reason: string, httpServer: http.Server): Promise<void> {
  if (isShuttingDown) {
    return;
  }
  isShuttingDown = true;

  LOGGER.info(`Received ${reason}. Shutting down gracefully...`);
  await closeHttpServer(httpServer);
  process.exit(0);
}

function handleSignalFromOS(signal: string, httpServer: http.Server) {
  gracefulShutdown(signal, httpServer).catch((err: unknown) => {
    LOGGER.error(
      `Error during ${signal} shutdown`,
      LogField.error(err instanceof Error ? err : new Error(String(err)))
    );
    process.exit(1);
  });
}

async function main() {
  // Top-Level Await demonstration
  const files = await readdir(".");
  LOGGER.debug("Top-Level Await works!", LogField.array("files", files));

  const frontendClientUrl = config.get<string>("frontendClientUrl");
  const corsOptions: cors.CorsOptions = {
    origin: [frontendClientUrl],
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "HEAD"],
    credentials: true
  };

  const app = express();
  app.use(express.json({ limit: "1mb" }));
  app.use(express.urlencoded({ limit: "1mb", extended: true }));
  app.use(cors(corsOptions));
  app.use(APP_ROUTER);

  const httpServer = http.createServer(app);

  const backendServerPort = config.get<number>("backendServerPort");
  const backendServerUrl = config.get<string>("backendServerUrl");

  httpServer.listen(backendServerPort, () => {
    LOGGER.info("Server started", LogField.string("url", backendServerUrl), LogField.int("port", backendServerPort));
  });

  process.on("SIGINT", () => handleSignalFromOS("SIGINT", httpServer));
  process.on("SIGTERM", () => handleSignalFromOS("SIGTERM", httpServer));
  httpServer.on("error", (err: Error) => {
    LOGGER.error("HTTP server error", LogField.error(err));
    handleSignalFromOS("HTTP_SERVER_ERROR", httpServer);
  });
}

await main();
