const { Worker } = require("bullmq");
const connection = require("../config/redis");
const runDocker = require("../services/dockerRunner");

const worker = new Worker(
  "code-execution",
  async (job) => {
    const { code, language, jobId } = job.data;
    console.log("Received job:", jobId);
    const result = await runDocker(code, language, jobId);

    console.log("Container exit code:", result.exitCode);
    console.log("Result:", result.output);

    return result;
  },
  { connection },
);

worker.on("completed", (job) => {
  console.log("Job completed:", job.id);
});

worker.on("failed", (job, err) => {
  console.error("Job failed:", job?.id, err.message);
});

worker.on("error", (err) => {
  console.error("Worker error:", err.message);
});

console.log("Worker started...");
