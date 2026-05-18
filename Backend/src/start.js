const { spawn } = require("child_process");

const npmCommand = process.platform === "win32" ? "npm.cmd" : "npm";

const startProcess = (name, script) => {
  const child = spawn(npmCommand, ["run", script], {
    stdio: "inherit",
  });

  child.on("exit", (code) => {
    console.log(`${name} exited with code ${code}`);
  });

  return child;
};

const api = startProcess("API", "start:api");
const worker = startProcess("Worker", "start:worker");

const shutdown = () => {
  api.kill();
  worker.kill();
  process.exit(0);
};

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
