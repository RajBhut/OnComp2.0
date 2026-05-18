import Editor from "@monaco-editor/react";
import type { Dispatch, SetStateAction } from "react";

type CodeEditorProps = {
  code: string;
  setCode: Dispatch<SetStateAction<string>>;
};
export default function CodeEditor({ code, setCode }: CodeEditorProps) {
  return (
    <Editor
      height="60vh"
      defaultLanguage="javascript"
      theme="vs-dark"
      value={code}
      onChange={(value) => setCode(value ?? "")}
    />
  );
}
