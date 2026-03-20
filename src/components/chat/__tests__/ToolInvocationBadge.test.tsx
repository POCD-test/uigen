import { test, expect, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import { ToolInvocationBadge } from "../ToolInvocationBadge";

afterEach(() => {
  cleanup();
});

test("renders green dot when complete", () => {
  const { container } = render(
    <ToolInvocationBadge toolName="str_replace_editor" args={{ command: "create", path: "/App.jsx" }} isComplete={true} />
  );
  expect(container.querySelector(".bg-emerald-500")).not.toBeNull();
  expect(container.querySelector(".animate-spin")).toBeNull();
});

test("renders spinner when in progress", () => {
  const { container } = render(
    <ToolInvocationBadge toolName="str_replace_editor" args={{ command: "create", path: "/App.jsx" }} isComplete={false} />
  );
  expect(container.querySelector(".animate-spin")).not.toBeNull();
  expect(container.querySelector(".bg-emerald-500")).toBeNull();
});

test("renders friendly label for create command", () => {
  render(
    <ToolInvocationBadge toolName="str_replace_editor" args={{ command: "create", path: "/App.jsx" }} isComplete={true} />
  );
  expect(screen.getByText("Creating /App.jsx")).toBeDefined();
});

test("renders friendly label for file_manager delete", () => {
  render(
    <ToolInvocationBadge toolName="file_manager" args={{ command: "delete", path: "/old.tsx" }} isComplete={true} />
  );
  expect(screen.getByText("Deleting /old.tsx")).toBeDefined();
});

test("renders fallback for missing args", () => {
  render(
    <ToolInvocationBadge toolName="str_replace_editor" isComplete={false} />
  );
  expect(screen.getByText("Editing file...")).toBeDefined();
});
