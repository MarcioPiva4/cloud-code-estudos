import { test, expect, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import { ToolInvocationStatus } from "../ToolInvocationStatus";

afterEach(() => {
  cleanup();
});

test("renders friendly label for completed str_replace_editor create", () => {
  render(
    <ToolInvocationStatus
      toolInvocation={{
        toolCallId: "1",
        toolName: "str_replace_editor",
        args: { command: "create", path: "/src/Button.tsx" },
        state: "result",
        result: "Success",
      }}
    />
  );

  expect(screen.getByText("Creating Button.tsx")).toBeDefined();
});

test("renders friendly label for in-progress str_replace_editor edit", () => {
  render(
    <ToolInvocationStatus
      toolInvocation={{
        toolCallId: "2",
        toolName: "str_replace_editor",
        args: { command: "str_replace", path: "/src/App.jsx" },
        state: "call",
      }}
    />
  );

  expect(screen.getByText("Editing App.jsx")).toBeDefined();
});

test("renders friendly label for file_manager delete", () => {
  render(
    <ToolInvocationStatus
      toolInvocation={{
        toolCallId: "3",
        toolName: "file_manager",
        args: { command: "delete", path: "/src/Old.tsx" },
        state: "result",
        result: "Deleted",
      }}
    />
  );

  expect(screen.getByText("Deleting Old.tsx")).toBeDefined();
});

test("shows green dot when state is result", () => {
  const { container } = render(
    <ToolInvocationStatus
      toolInvocation={{
        toolCallId: "4",
        toolName: "str_replace_editor",
        args: { command: "create", path: "/src/Card.tsx" },
        state: "result",
        result: "Done",
      }}
    />
  );

  expect(container.querySelector(".bg-emerald-500")).toBeDefined();
  expect(container.querySelector(".animate-spin")).toBeNull();
});

test("shows spinner when state is call", () => {
  const { container } = render(
    <ToolInvocationStatus
      toolInvocation={{
        toolCallId: "5",
        toolName: "str_replace_editor",
        args: { command: "create", path: "/src/Card.tsx" },
        state: "call",
      }}
    />
  );

  expect(container.querySelector(".animate-spin")).toBeDefined();
  expect(container.querySelector(".bg-emerald-500")).toBeNull();
});

test("shows spinner when state is partial-call", () => {
  const { container } = render(
    <ToolInvocationStatus
      toolInvocation={{
        toolCallId: "6",
        toolName: "str_replace_editor",
        args: {},
        state: "partial-call",
      }}
    />
  );

  expect(container.querySelector(".animate-spin")).toBeDefined();
});

test("falls back to raw tool name for unknown tool", () => {
  render(
    <ToolInvocationStatus
      toolInvocation={{
        toolCallId: "7",
        toolName: "some_unknown_tool",
        args: {},
        state: "result",
        result: "ok",
      }}
    />
  );

  expect(screen.getByText("some_unknown_tool")).toBeDefined();
});
