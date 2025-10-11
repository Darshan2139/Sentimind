import "dotenv/config";
import express from "express";
import cors from "cors";
import { handleDemo } from "./routes/demo";
import {
  getSummary,
  getMentions,
  getTrends,
  getPlatformBreakdown,
  getKeywordCloud,
  startMockStream,
  toCSV,
} from "./realtime";

export function createServer() {
  const app = express();

  // Middleware
  app.use(cors());
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // Health
  app.get("/health", (_req, res) => res.json({ ok: true }));

  // Auth & Team management
  const { authRouter } = require("./auth");
  app.use("/api", authRouter);

  // Example API routes
  app.get("/api/ping", (_req, res) => {
    const ping = process.env.PING_MESSAGE ?? "ping";
    res.json({ message: ping });
  });

  app.get("/api/demo", handleDemo);

  // Sentiment Analytics API
  app.get("/api/summary", (_req, res) => {
    res.json(getSummary());
  });

  app.get("/api/mentions", (req, res) => {
    const limit = Math.max(1, Math.min(500, Number(req.query.limit) || 50));
    res.json({ items: getMentions(limit) });
  });

  app.get("/api/trends", (req, res) => {
    const window = Math.max(5, Math.min(1440, Number(req.query.window) || 60));
    res.json({ points: getTrends(window) });
  });

  app.get("/api/platforms", (_req, res) => {
    res.json({ items: getPlatformBreakdown() });
  });

  app.get("/api/languages", (_req, res) => {
    const { getLanguageBreakdown } = require("./realtime");
    res.json({ items: getLanguageBreakdown() });
  });

  app.get("/api/keywords", (req, res) => {
    const limit = Math.max(5, Math.min(200, Number(req.query.limit) || 30));
    res.json({ items: getKeywordCloud(limit) });
  });

  app.get("/api/export/csv", (_req, res) => {
    const csv = toCSV(getMentions(500));
    const fn = `sentiment-export-${Date.now()}.csv`;
    res.setHeader("Content-Type", "text/csv");
    res.setHeader("Content-Disposition", `attachment; filename=\"${fn}\"`);
    res.send(csv);
  });

  // Start mock stream for demo/dev if not running
  startMockStream();

  return app;
}
