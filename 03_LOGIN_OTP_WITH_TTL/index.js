import express from "express";
import Redis from "ioredis";

const app = express();

app.use(express.json());

const getOtpKey = (phone) => {
  return `otp:${phone}`;
};

const redis = new Redis(process.env.REDIS_URL || "redis://localhost:6379");

app.post("/otp", async (req, res) => {
  const { phone } = req.body;
  const otp = Math.floor(100000 + Math.random() * 900000).toString();
  await redis.set(getOtpKey(phone), otp, "EX", 30);

  return res.status(201).json({
    message: "OTP sent",
    otp,
  });
});

app.post("/verify-otp", async (req, res) => {
  const { phone, otp } = req.body;
  const savedOtp = await redis.get(getOtpKey(phone));

  if (!savedOtp) {
    return res.status(400).json({
      message: "OTP expired or not fouund",
    });
  }

  if (savedOtp !== otp) {
    return res.status(401).json({
      message: "OTP is not correct",
    });
  }

  await redis.del(getOtpKey(phone));

  return res.status(200).json({
    message: "OTP verified successfully",
  });
});

app.get("/:phone/ttl", async (req, res) => {
  const { phone } = req.params;

  const ttl = await redis.ttl(getOtpKey(phone));

  return res.status(200).json({
    ttl,
  });
});

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
