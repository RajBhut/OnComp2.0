type OutputType = {
  output: string;
  status?: string;
};
export default function Output({ output, status = "Idle" }: OutputType) {
  const statusClass = status.toLowerCase().replace(/[^a-z]+/g, "-");

  return (
    <div className="output-panel">
      <div className={`output-status ${statusClass}`}>Status: {status}</div>
      <pre>{output}</pre>
    </div>
  );
}
