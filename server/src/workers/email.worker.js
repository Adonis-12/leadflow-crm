import { Worker } from "bullmq";
import { redisConnection } from "../config/redis.js";
import { sendWelcomeEmail } from "../utils/mailer/mails.js";

export const emailWorker = new Worker(
  "email-queue",

  async (job) => {
    switch (job.name) {
      case "welcome-email": {
        try{
          await sendWelcomeEmail(job.data);
          break;
        }catch(err){
          console.error(err);
          throw Error
        }
      }

      default:
        throw new Error(`Unknown job: ${job.name}`);
    }
  },

  {
    connection: redisConnection,
    concurrency: 5,
  }
);

emailWorker.on("completed", (job) => {
  console.log(`Job ${job.id} completed`);
});

emailWorker.on("failed", (job, error) => {
  console.error(`Job ${job?.id} failed:`, error.message);
});

emailWorker.on("error", (error) => {
  console.error("Worker error:", error);
});