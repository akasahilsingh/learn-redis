import express from "express";
import Redis from "ioredis";

const app = express();

app.use(express.json());

const redis = new Redis(process.env.REDIS_URL || "redis://localhost:6379");

const leaderBoardKey = "leader:key"

app.post("/post/:id/view", async(req, res) => {

    await redis.set(leaderBoardKey, JSON.stringify(req.body))

    const response = await redis.incr(leaderBoardKey, ()=> {
        console.log("Successfully increased by 1")
    })

    return res.status(201).json({
        message: "Successfully increased",
        response
    })

})

app.post("/leaderboard/score", async(req, res) => {

})

app.get("/leaderboard", async(req, res) => {

})

app.get("/leaderboard/:userid/rank", async(req, res) => {

})



app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
