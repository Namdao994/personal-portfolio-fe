export const emptyWorkspaceCodeDemoXL = `const workspace = getOpenFiles('you-were-looking-for');

if (!workspace) {
  console.log("🚧 Empty Workspace Alert 🚧");
  console.log("Looks like you haven't opened any file yet.");
  console.log("💡 Try opening a file from the sidebar!");
  throw new Error("No file is open. 📂");
}

/* 📝 Workspace Tips:
 * - Open a file from the sidebar
 * - Close files with the tab button
 * - Enjoy the flow ✨
 */

export function Workspace() {
  return "Waiting for your first file...";
}`;

export const emptyWorkspaceCodeDemoXS = `const workspace = getOpenFiles('you-were-looking-for');

if (!workspace) {
  throw new Error("No file is open. 📂");
}

export function Workspace() {
  return "Waiting for your first file...";
}`;

export const emptyWorkspaceCodeDemo = `throw new Error("No file is open. 📂");

export function Workspace() {
  return "Waiting for your first file...";
}`;
