import { Worker } from "bullmq";
import { connection } from "./queue.js";

const emailWorker = new Worker(
  "emails",
  async (job) => {
    console.log("Processing email job...", job.id, job.name, job.data);
    console.log("Email job completed", job.id, job.name);
  },
  { connection },
);

emailWorker.on("completed", (job) => {
  console.log("Email job completed!", job.id, job.name, job.date);
});

emailWorker.on("failed", (job, error) => {
  console.log("Email job failed!", job?.id, job?.name, error?.message);
});
