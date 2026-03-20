/**
 * Returns a user-friendly label for a tool invocation based on its name and args.
 */
export function getToolLabel(
  toolName: string,
  args?: Record<string, unknown>
): string {
  if (toolName === "str_replace_editor") {
    if (!args || !args.command) return "Editing file...";
    const path = args.path as string | undefined;
    switch (args.command) {
      case "create":
        return path ? `Creating ${path}` : "Creating file...";
      case "str_replace":
      case "insert":
        return path ? `Editing ${path}` : "Editing file...";
      case "view":
        return path ? `Viewing ${path}` : "Viewing file...";
      case "undo_edit":
        return path ? `Undoing edit on ${path}` : "Undoing edit...";
      default:
        return "Editing file...";
    }
  }

  if (toolName === "file_manager") {
    if (!args || !args.command) return "Managing files...";
    const path = args.path as string | undefined;
    switch (args.command) {
      case "rename": {
        const newPath = args.new_path as string | undefined;
        if (path && newPath) return `Renaming ${path} → ${newPath}`;
        if (path) return `Renaming ${path}`;
        return "Renaming file...";
      }
      case "delete":
        return path ? `Deleting ${path}` : "Deleting file...";
      default:
        return "Managing files...";
    }
  }

  return toolName;
}
