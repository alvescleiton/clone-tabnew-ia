import { spawn } from "node:child_process";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const NEXT_BIN = require.resolve("next/dist/bin/next");

const PORT = process.env.TEST_PORT || "3100";
const BASE_URL = `http://localhost:${PORT}`;
const STARTUP_TIMEOUT_MS = 30000;

async function waitForServer(server) {
  const deadline = Date.now() + STARTUP_TIMEOUT_MS;

  while (Date.now() < deadline) {
    if (server.exitCode !== null) {
      throw new Error(
        `O servidor encerrou antes de ficar pronto (código ${server.exitCode}).`,
      );
    }

    try {
      await fetch(BASE_URL, { signal: AbortSignal.timeout(1000) });
      return;
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 250));
    }
  }

  throw new Error(`O servidor não respondeu em ${BASE_URL} a tempo.`);
}

function stopServer(server) {
  if (server.exitCode !== null) return Promise.resolve();

  return new Promise((resolve) => {
    server.once("exit", resolve);
    // Mata o grupo de processos inteiro para não deixar processos órfãos.
    process.kill(-server.pid, "SIGTERM");
  });
}

export default async function setup({ provide }) {
  const server = spawn(process.execPath, [NEXT_BIN, "start", "-p", PORT], {
    detached: true,
    stdio: ["ignore", "ignore", "inherit"],
  });

  try {
    await waitForServer(server);
  } catch (error) {
    await stopServer(server);
    throw error;
  }

  provide("baseUrl", BASE_URL);

  return () => stopServer(server);
}
