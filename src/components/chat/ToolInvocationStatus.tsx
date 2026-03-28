"use client";

import { Loader2 } from "lucide-react";
import { getToolLabel } from "./getToolLabel";

interface ToolInvocationStatusProps {
  toolInvocation: {
    toolCallId: string;
    toolName: string;
    args: Record<string, unknown>;
    state: "partial-call" | "call" | "result";
    result?: unknown;
  };
}

export function ToolInvocationStatus({
  toolInvocation,
}: ToolInvocationStatusProps) {
  const label = getToolLabel(toolInvocation.toolName, toolInvocation.args);
  const isComplete =
    toolInvocation.state === "result" && toolInvocation.result;

  return (
    <div className="inline-flex items-center gap-2 mt-2 px-3 py-1.5 bg-neutral-50 rounded-lg text-xs font-mono border border-neutral-200">
      {isComplete ? (
        <>
          <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
          <span className="text-neutral-700">{label}</span>
        </>
      ) : (
        <>
          <Loader2 className="w-3 h-3 animate-spin text-blue-600" />
          <span className="text-neutral-700">{label}</span>
        </>
      )}
    </div>
  );
}
