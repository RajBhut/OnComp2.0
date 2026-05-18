import { useState } from "react";
import axios from "axios";
import CodeEditor from "./componants/CodeEditor";
import Output from "./componants/Output";
import toast from "react-hot-toast";
import "./App.css";

type PollResponse = {
  status: "completed" | "failed" | "processing" | "not_found";
  jobId: string;
  result?: {
    output?: string;
    exitCode?: number;
  };
  error?: string;
  message?: string;
};

function App() {
  const [code, setCode] = useState(`console.log("Hello World")`);
  const [output, setOutput] = useState("");
  const [status, setStatus] = useState("Idle");
  const [isRunning, setIsRunning] = useState(false);

  const normalizeOutput = (rawOutput: string) => {
    return rawOutput
      .replace(/\u001b\[[0-9;]*[a-zA-Z]/g, "")
      .replace(/\u0000/g, "")
      .replace(/[^\x09\x0A\x0D\x20-\x7E]/g, "")
      .trim();
  };

  const pollResult = async (jobId: string) => {
    while (true) {
      const pollRes = await axios.get<PollResponse>(
        `http://localhost:5000/run/${jobId}`,
        {
          params: {
            timeoutMs: 25000,
            intervalMs: 1000,
          },
        },
      );

      if (pollRes.data.status === "completed") {
        const runOutput = pollRes.data.result?.output ?? "";
        const exitCode = pollRes.data.result?.exitCode;
        const cleanedOutput = normalizeOutput(runOutput);

        setStatus("Completed");
        setOutput(
          exitCode === undefined
            ? cleanedOutput || "No output"
            : `Exit code: ${exitCode}\n${cleanedOutput || "No output"}`,
        );
        toast.success("Execution completed");
        return;
      }

      if (pollRes.data.status === "failed") {
        setStatus("Failed");
        setOutput(pollRes.data.error || "Execution failed");
        toast.error("Execution failed");
        return;
      }

      if (pollRes.data.status === "not_found") {
        setStatus("Not Found");
        setOutput("Job not found");
        toast.error("Job not found");
        return;
      }

      setStatus("Running...");
    }
  };

  const runCode = async () => {
    setIsRunning(true);
    setStatus("Submitting...");
    setOutput("");

    try {
      const res = await axios.post("http://localhost:5000/run", {
        code,
        language: "javascript",
      });

      setStatus("Queued...");
      await pollResult(res.data.jobId);
    } catch (err) {
      setStatus("Failed");
      setOutput("Error running code");
      toast.error("Execution failed");
    } finally {
      setIsRunning(false);
    }
  };

  return (
    <div className="page">
      <div className="app-shell">
        <div className="app-head">
          <h1>OnComp JS Compiler</h1>
          <p>Run JavaScript securely in an isolated container.</p>
        </div>

        <div className="editor-wrap">
          <CodeEditor code={code} setCode={setCode} />
        </div>

        <button onClick={runCode} disabled={isRunning} className="run-button">
          {isRunning ? "Running..." : "Run Code"}
        </button>

        <Output output={output} status={status} />
      </div>
    </div>
  );
}

export default App;
