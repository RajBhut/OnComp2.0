const Docker = require("dockerode");
const fs = require("fs");
const path = require("path");

const docker = new Docker();
const ANSI_REGEX = /\u001b\[[0-9;]*[a-zA-Z]/g;

const normalizeOutput = (rawOutput) => {
  return rawOutput.replace(ANSI_REGEX, "").replace(/\r\n/g, "\n").trim();
};

const runDocker = async (code, language, jobId) => {
  const jobDir = path.join(__dirname, "../../temp", jobId);
  fs.mkdirSync(jobDir, { recursive: true });

  const filePath = path.join(jobDir, "code.js");
  fs.writeFileSync(filePath, code);
  console.log("Code written to file:", filePath);

  let container;

  try {
    await docker.ping();

    container = await docker.createContainer({
      Image: "node:alpine",
      Cmd: ["node", "/app/code.js"],
      Env: ["FORCE_COLOR=0", "NO_COLOR=1", "NODE_DISABLE_COLORS=1"],
      HostConfig: {
        Binds: [`${jobDir}:/app`],
        Memory: 128 * 1024 * 1024,
        CpuQuota: 50000,
        NetworkMode: "none",
      },
      Tty: true,
    });

    await container.start();
    const exitResult = await container.wait();

    const logBuffer = await container.logs({
      stdout: true,
      stderr: true,
      follow: false,
    });

    const output = normalizeOutput(logBuffer.toString());

    await container.remove({ force: true });

    return {
      output,
      exitCode: exitResult.StatusCode,
    };
  } catch (error) {
    console.error("Docker execution failed:", error.message);

    if (container) {
      try {
        await container.remove({ force: true });
      } catch {}
    }

    throw error;
  }
};

module.exports = runDocker;
