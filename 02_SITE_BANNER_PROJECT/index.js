import express from "express";
import Redis from "ioredis";

const app = express();

app.use(express.json());

const redis = new Redis(process.env.REDIS_URL || "redis://localhost:6379");

const BANNER_KEY = "app:banner";

app.post("/banner", async (req, res) => {
  const result = await redis.set(
    BANNER_KEY,
    req.body.message || "Welcome from Sahil Singh",
  );
  return res.status(200).json({
    success: true,
    result,
  });
});

app.get("/banner", async (req, res) => {
  const result = (await redis.get(BANNER_KEY)) || "No Banner right now";
  console.log(result);
  return res.status(200).json({
    success: true,
    result,
  });
});

app.get("/banner/exists", async (req, res) => {
  const result = await redis.exists(BANNER_KEY);
  return res.status(200).json({
    success: true,
    result,
    exists: Boolean(result),
  });
});

app.delete("/banner", async (req, res) => {
  const result = await redis.del(BANNER_KEY);
  return res.status(200).json({
    success: true,
    result,
  });
});

app.listen(3000, () => {
  console.log("App is running on port 3000");
});
