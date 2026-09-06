import express from "express";
import Redis from "ioredis";

const app = express();

app.use(express.json());

const redis = new Redis(process.env.REDIS_URL || "redis://localhost:6379");

// User will be stored as JSON but not used in actuall because in redis in redis.set() data is stored as string which can not be easily manipulated it can be replaced so we use JSON.stringify() to store and to gt JSON.parse() but dont use this instead use hset() in which it is stored in object

app.post("/user/:id/json", async (req, res) => {
  await redis.set(`user:${req.params.id}:json`, JSON.stringify(req.body));
  return res.status(201).json({
    message: "Saved successfully",
  });
});

app.get("/user/:id/json", async (req, res) => {
  const user = await redis.get(`user:${req.params.id}:json`);
  return res.status(201).json({
    message: "fetched successfully",
    user: user ? JSON.parse(user) : null,
  });
});

app.post("/user/:id/hash", async (req, res) => {
  await redis.hset(`user:${req.params.id}:hash`, req.body);
  return res.status(201).json({
    message: "Saved successfully",
  });
});

app.get("/user/:id/hash", async (req, res) => {
  const user = await redis.hgetall(`user:${req.params.id}:hash`);
  return res.status(201).json({
    message: "fetched successfully",
    user: user ? user : null,
  });
});


app.listen(3000, ()=>{
    console.log("Server is started at port 3000")
})