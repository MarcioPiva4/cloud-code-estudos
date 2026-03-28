import { test, expect } from "vitest";
import { getToolLabel } from "../getToolLabel";

test("returns 'Creating {filename}' for str_replace_editor create command", () => {
  expect(
    getToolLabel("str_replace_editor", {
      command: "create",
      path: "/src/components/Button.tsx",
    })
  ).toBe("Creating Button.tsx");
});

test("returns 'Editing {filename}' for str_replace_editor str_replace command", () => {
  expect(
    getToolLabel("str_replace_editor", {
      command: "str_replace",
      path: "/src/App.jsx",
    })
  ).toBe("Editing App.jsx");
});

test("returns 'Editing {filename}' for str_replace_editor insert command", () => {
  expect(
    getToolLabel("str_replace_editor", {
      command: "insert",
      path: "/src/App.jsx",
    })
  ).toBe("Editing App.jsx");
});

test("returns 'Viewing {filename}' for str_replace_editor view command", () => {
  expect(
    getToolLabel("str_replace_editor", {
      command: "view",
      path: "/src/App.jsx",
    })
  ).toBe("Viewing App.jsx");
});

test("returns 'Undoing edit to {filename}' for str_replace_editor undo_edit command", () => {
  expect(
    getToolLabel("str_replace_editor", {
      command: "undo_edit",
      path: "/src/App.jsx",
    })
  ).toBe("Undoing edit to App.jsx");
});

test("returns 'Renaming {filename}' for file_manager rename command", () => {
  expect(
    getToolLabel("file_manager", {
      command: "rename",
      path: "/src/OldName.tsx",
      new_path: "/src/NewName.tsx",
    })
  ).toBe("Renaming OldName.tsx");
});

test("returns 'Deleting {filename}' for file_manager delete command", () => {
  expect(
    getToolLabel("file_manager", { command: "delete", path: "/src/Unused.tsx" })
  ).toBe("Deleting Unused.tsx");
});

test("extracts basename from deeply nested path", () => {
  expect(
    getToolLabel("str_replace_editor", {
      command: "create",
      path: "/src/components/ui/forms/Input.tsx",
    })
  ).toBe("Creating Input.tsx");
});

test("falls back to raw tool name for unknown tool", () => {
  expect(getToolLabel("unknown_tool", { command: "run" })).toBe(
    "unknown_tool"
  );
});

test("falls back to raw tool name when path is missing", () => {
  expect(
    getToolLabel("str_replace_editor", { command: "create" })
  ).toBe("str_replace_editor");
});

test("falls back to raw tool name when args are empty", () => {
  expect(getToolLabel("str_replace_editor", {})).toBe("str_replace_editor");
});
