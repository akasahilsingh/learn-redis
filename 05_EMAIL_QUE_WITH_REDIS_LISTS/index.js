import express from "express";
import Redis from "ioredis";

// Drawbacks of this:
// If server is crashed and job is popped or loss then there is no retry mechanism and no parallel worker

const app = express();

app.use(express.json());

const redis = new Redis(process.env.REDIS_URL || "redis://localhost:6379");

const key = "queue:email";

app.post("/email", async (req, res) => {
  const job = {
    to: req.body.to,
    from: req.body.from,
    subject: req.body.subject || "No subject",
    createdAt: new Date().toISOString(),
  };

  await redis.lpush(key, JSON.stringify(job));

  return res.status(201).json({
    queued: true,
    job,
  });
});

app.get("/email/process-one", async (req, res) => {
  const rawJob = await redis.rpop(key);
  if (!rawJob) {
    return res.status(404).json({
      message: "Email not found",
    });
  }
  const job = JSON.parse(rawJob);
  return res.status(200).json({
    message: "Sent Successfully",
    job,
  });
});
app.listen(3000, () => {
  console.log("Server is started at port 3000");
});
