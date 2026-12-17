import express from "express";
import Redis from "ioredis";

const app = express();

app.use(express.json());

const publisher = new Redis(process.env.REDIS_URL || "redis://localhost:6379");

app.post("/notifications", async(req, res) => {
    const payload = {
        title: req.body.title || "Some already strored title",
        createAt: new Date().toISOString()
    }

    const receiver = await publisher.publish("notifications", JSON.stringify(payload))

    return res.status(200).json({
        message: "Notification sent"
    })
})

app.listen(3000, () => {
  console.log("Server is started at port 3000");
});
