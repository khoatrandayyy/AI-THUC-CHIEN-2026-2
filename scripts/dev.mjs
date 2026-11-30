import { spawn } from "node:child_process";

const isWin = process.platform === "win32";
const npmCmd = isWin ? "npm.cmd" : "npm";

function startService(name, workspace) {
  const child = spawn(npmCmd, ["--workspace", workspace, "run", "dev"], {
    stdio: "inherit",
    shell: isWin,
  });

  child.on("exit", (code) => {
    if (code !== null && code !== 0) {
      console.error(`[${name}] exited with code ${code}`);
    }
  });

  return child;
}

const be = startService("BE", "BE");
const fe = startService("FE", "FE");

function shutdown() {
  be.kill("SIGINT");
  fe.kill("SIGINT");
  process.exit(0);
}

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
