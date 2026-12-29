const express = require("express");
const os = require("os");

const app = express();

app.get("/api/info", (req, res) => {
  res.json({
    app: process.env.APP_NAME || "unnamed",
    hostname: os.hostname(),
    forwardedFor: req.headers["x-forwarded-for"] || "direct",
  });
});

app.listen(3000, "0.0.0.0", () => {
  console.log("Backend listening on 3000");
});