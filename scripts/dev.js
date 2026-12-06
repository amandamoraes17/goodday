import { spawn } from "node:child_process";

const isWin = process.platform === "win32";
const npmCmd = isWin ? "npm.cmd" : "npm";

const services = [
  { name: "API ", color: "\x1b[35m", cwd: "server", args: ["run", "dev"] },
  { name: "WEB ", color: "\x1b[33m", cwd: "client", args: ["run", "dev"] },
];

const reset = "\x1b[0m";
const children = [];

function prefixStream(stream, label, color, target) {
  let buffer = "";
  stream.on("data", (chunk) => {
    buffer += chunk.toString();
    const lines = buffer.split(/\r?\n/);
    buffer = lines.pop() ?? "";
    for (const line of lines) {
      if (line.trim().length > 0) {
        target.write(`${color}[${label}]${reset} ${line}\n`);
      }
    }
  });
}

console.log("\n\x1b[35mGooday\x1b[0m | Iniciando Backend (http://localhost:3001) e Frontend (http://localhost:5173)...\n");

for (const svc of services) {
  const child = spawn(npmCmd, svc.args, {
    cwd: svc.cwd,
    shell: isWin,
    stdio: ["ignore", "pipe", "pipe"],
  });

  prefixStream(child.stdout, svc.name, svc.color, process.stdout);
  prefixStream(child.stderr, svc.name, svc.color, process.stderr);

  child.on("exit", (code) => {
    if (code && code !== 0) {
      console.error(`${svc.color}[${svc.name}]${reset} encerrou com codigo ${code}`);
    }
  });

  children.push(child);
}

let shuttingDown = false;
function shutdown() {
  if (shuttingDown) return;
  shuttingDown = true;

  for (const child of children) {
    if (!child.pid) continue;
    if (isWin) {
      spawn("taskkill", ["/pid", String(child.pid), "/T", "/F"], { stdio: "ignore" });
    } else if (!child.killed) {
      child.kill("SIGINT");
    }
  }

  setTimeout(() => process.exit(0), 200);
}

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
