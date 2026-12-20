import { spawnSync } from "child_process";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const wasmDir = path.join(rootDir, "node_modules", "@next", "swc-wasm-nodejs");
const nextBin = path.join(rootDir, "node_modules", "next", "dist", "bin", "next");

const args = process.argv.slice(2);
const result = spawnSync(process.execPath, [nextBin, ...args], {
  cwd: rootDir,
  stdio: "inherit",
  env: {
    ...process.env,
    NEXT_TEST_WASM_DIR: wasmDir,
  },
});

process.exit(result.status ?? 1);
