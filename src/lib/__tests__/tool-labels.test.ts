import { test, expect } from "vitest";
import { getToolLabel } from "../tool-labels";

// str_replace_editor tests
test("create command with path", () => {
  expect(getToolLabel("str_replace_editor", { command: "create", path: "/App.jsx" }))
    .toBe("Creating /App.jsx");
});

test("create command without path", () => {
  expect(getToolLabel("str_replace_editor", { command: "create" }))
    .toBe("Creating file...");
});

test("str_replace command with path", () => {
  expect(getToolLabel("str_replace_editor", { command: "str_replace", path: "/App.jsx" }))
    .toBe("Editing /App.jsx");
});

test("insert command with path", () => {
  expect(getToolLabel("str_replace_editor", { command: "insert", path: "/utils.ts" }))
    .toBe("Editing /utils.ts");
});

test("view command with path", () => {
  expect(getToolLabel("str_replace_editor", { command: "view", path: "/App.jsx" }))
    .toBe("Viewing /App.jsx");
});

test("view command without path", () => {
  expect(getToolLabel("str_replace_editor", { command: "view" }))
    .toBe("Viewing file...");
});

test("undo_edit command with path", () => {
  expect(getToolLabel("str_replace_editor", { command: "undo_edit", path: "/App.jsx" }))
    .toBe("Undoing edit on /App.jsx");
});

test("undo_edit command without path", () => {
  expect(getToolLabel("str_replace_editor", { command: "undo_edit" }))
    .toBe("Undoing edit...");
});

test("str_replace_editor with no args", () => {
  expect(getToolLabel("str_replace_editor")).toBe("Editing file...");
});

test("str_replace_editor with unknown command", () => {
  expect(getToolLabel("str_replace_editor", { command: "unknown" }))
    .toBe("Editing file...");
});

// file_manager tests
test("rename command with both paths", () => {
  expect(getToolLabel("file_manager", { command: "rename", path: "/old.tsx", new_path: "/new.tsx" }))
    .toBe("Renaming /old.tsx → /new.tsx");
});

test("rename command with only path", () => {
  expect(getToolLabel("file_manager", { command: "rename", path: "/old.tsx" }))
    .toBe("Renaming /old.tsx");
});

test("rename command with no paths", () => {
  expect(getToolLabel("file_manager", { command: "rename" }))
    .toBe("Renaming file...");
});

test("delete command with path", () => {
  expect(getToolLabel("file_manager", { command: "delete", path: "/old.tsx" }))
    .toBe("Deleting /old.tsx");
});

test("delete command without path", () => {
  expect(getToolLabel("file_manager", { command: "delete" }))
    .toBe("Deleting file...");
});

test("file_manager with no args", () => {
  expect(getToolLabel("file_manager")).toBe("Managing files...");
});

test("file_manager with unknown command", () => {
  expect(getToolLabel("file_manager", { command: "unknown" }))
    .toBe("Managing files...");
});

// Unknown tool fallback
test("unknown tool returns raw name", () => {
  expect(getToolLabel("some_other_tool")).toBe("some_other_tool");
});
