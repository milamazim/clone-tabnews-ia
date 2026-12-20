import { spawn } from "node:child_process";
import { createRequire } from "node:module";
import { createServer } from "node:net";

const require = createRequire(import.meta.url);
const STARTUP_TIMEOUT_MS = 30000;

function getFreePort() {
  return new Promise((resolve, reject) => {
    const server = createServer();
    server.unref();
    server.on("error", reject);
    server.listen(0, "127.0.0.1", () => {
      const { port } = server.address();
      server.close(() => resolve(port));
    });
  });
}

async function waitForServer(baseUrl, child) {
  const deadline = Date.now() + STARTUP_TIMEOUT_MS;

  while (Date.now() < deadline) {
    if (child.exitCode !== null) {
      throw new Error(
        `O servidor do Next.js encerrou com código ${child.exitCode}. ` +
          'Rode "npm run build" antes dos testes.',
      );
    }

    try {
      await fetch(baseUrl, { signal: AbortSignal.timeout(1000) });
      return;
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 250));
    }
  }

  throw new Error("O servidor do Next.js não respondeu a tempo.");
}

export default async function setup(project) {
  // O "next start" roda em modo de produção e não lê o .env.development,
  // então as credenciais do banco local são carregadas aqui e herdadas pelo servidor.
  process.loadEnvFile(".env.development");

  const port = await getFreePort();
  const baseUrl = `http://127.0.0.1:${port}`;
  const nextBin = require.resolve("next/dist/bin/next");

  const child = spawn(
    process.execPath,
    [nextBin, "start", "-p", String(port), "-H", "127.0.0.1"],
    { stdio: ["ignore", "ignore", "inherit"] },
  );

  try {
    await waitForServer(baseUrl, child);
  } catch (error) {
    child.kill();
    throw error;
  }

  project.provide("baseUrl", baseUrl);

  return () => {
    child.kill();
  };
}
