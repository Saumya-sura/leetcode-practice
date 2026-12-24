const express = require("express");
const Redis = require("ioredis");

const app = express();
const redis = new Redis({
  host: process.env.REDIS_HOST || "localhost",
  port: 6379,
});

app.get("/", async (req, res) => {
  const visits = await redis.incr("visits");
  res.json({ service: "node-counter", visits });
});

app.listen(3000, "0.0.0.0", () => {
  console.log("API listening on port 3000");
});