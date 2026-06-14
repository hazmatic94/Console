import { spawn } from "node:child_process";

const viteArgs = ["--host", "127.0.0.1", ...process.argv.slice(2)];
const viteBin = process.platform === "win32" ? "node_modules/.bin/vite.cmd" : "node_modules/.bin/vite";

const processes = [
  spawn("node", ["server/googlePlacesServer.js"], { stdio: "inherit" }),
  spawn(viteBin, viteArgs, { stdio: "inherit" }),
];

function shutdown() {
  for (const processRef of processes) {
    processRef.kill("SIGTERM");
  }
}

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);

for (const processRef of processes) {
  processRef.on("exit", (code) => {
    if (code && code !== 0) shutdown();
  });
}
