const jobQueue = require("../queue/jobQueue");
const { v4: uuid } = require("uuid");

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

exports.runCode = async (req, res) => {
  const { code, language } = req.body;

  const jobId = uuid();

  await jobQueue.add(
    "execute",
    {
      jobId,
      code,
      language,
    },
    {
      jobId,
    },
  );

  res.json({
    message: "Job submitted",
    jobId,
  });
};

exports.pollJobResult = async (req, res) => {
  const { jobId } = req.params;
  const timeoutMs = Number(req.query.timeoutMs ?? 25000);
  const intervalMs = Number(req.query.intervalMs ?? 1000);

  const start = Date.now();

  while (Date.now() - start < timeoutMs) {
    const job = await jobQueue.getJob(jobId);

    if (!job) {
      return res.status(404).json({
        status: "not_found",
        message: "Job not found",
        jobId,
      });
    }

    const state = await job.getState();

    if (state === "completed") {
      return res.json({
        status: "completed",
        jobId,
        result: job.returnvalue,
      });
    }

    if (state === "failed") {
      return res.status(500).json({
        status: "failed",
        jobId,
        error: job.failedReason,
      });
    }

    await sleep(intervalMs);
  }

  return res.status(202).json({
    status: "processing",
    jobId,
    message: "Job is still running. Poll again.",
  });
};
