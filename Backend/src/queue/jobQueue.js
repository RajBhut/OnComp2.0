const { Queue } = require("bullmq");
const connection = require("../config/redis");

const jobQueue = new Queue("code-execution", { connection });

module.exports = jobQueue;
