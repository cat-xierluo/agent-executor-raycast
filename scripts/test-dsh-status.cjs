const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const vm = require("node:vm");
const ts = require("typescript");

const root = path.resolve(__dirname, "..");
const temp = fs.mkdtempSync(path.join(os.tmpdir(), "dsh status-"));
const logDir = path.join(temp, "logs");
fs.mkdirSync(logDir, { recursive: true });

const modules = new Map();
const stub = new Proxy(
  {
    getPreferenceValues: () => ({}),
    LocalStorage: {},
    Icon: new Proxy({}, { get: () => "" }),
    Color: new Proxy({}, { get: () => "" }),
  },
  { get: (target, key) => target[key] ?? (() => null) },
);

function load(filename) {
  if (modules.has(filename)) return modules.get(filename).exports;
  const mod = { exports: {} };
  modules.set(filename, mod);
  const source = ts.transpileModule(fs.readFileSync(filename, "utf8"), {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2022,
    },
  }).outputText;
  const localRequire = (id) => {
    if (id === "@raycast/api") return stub;
    if (id === "./stats") return { recordExecution() {}, getStats: () => ({}) };
    if (id === "./logger") {
      return {
        LOG_DIR: logDir,
        RUNS_DIR: path.join(logDir, "runs"),
        JSONL_LOG: path.join(logDir, "raycast-extension.jsonl"),
        INDEX_FILE: path.join(logDir, "index.txt"),
        ERROR_LOG: path.join(logDir, "errors.log"),
        writeJsonLog() {},
      };
    }
    return id.startsWith(".")
      ? load(path.resolve(path.dirname(filename), `${id}.ts`))
      : require(id);
  };
  vm.runInThisContext(`(function(require,module,exports){${source}\n})`, {
    filename,
  })(localRequire, mod, mod.exports);
  return mod.exports;
}

const status = load(path.join(root, "src/utils/status.ts"));

// A DSH run whose detached child died long ago must not stay "running"
// forever, and its real outcome must come from the session log.
const sessionHome = path.join(temp, "dsh-home");
const projectDir = path.join(sessionHome, "sessions", "--fixture-project--");
const sessionId = "session-fixture";
fs.mkdirSync(path.join(projectDir, sessionId), { recursive: true });
fs.writeFileSync(
  path.join(projectDir, sessionId, "session.v4.jsonl.zstd"),
  "not-really-zstd",
);
process.env.DSH_HOME = sessionHome;

const jsonl = path.join(logDir, "raycast-extension.jsonl");
const startedAt = new Date(Date.now() - 3 * 3600 * 1000);
const formatStamp = (date) => {
  const pad = (value) => String(value).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`;
};
const stamp = (offsetSeconds) =>
  formatStamp(new Date(startedAt.getTime() + offsetSeconds * 1000));

const rows = [
  {
    ts: stamp(0),
    event: "started",
    status: "running",
    run_id: "run_fixture",
    cmd: "/fixture /tmp/fixture.txt",
    target: "/tmp/fixture.txt",
    work_dir: temp,
  },
  {
    ts: stamp(1),
    event: "session",
    status: "running",
    run_id: "run_fixture",
    session_id: sessionId,
    backend: "dsh",
  },
  {
    ts: stamp(1),
    event: "executing",
    status: "running",
    run_id: "run_fixture",
    cmd: "/fixture /tmp/fixture.txt",
    pid: 999999,
  },
];
fs.writeFileSync(jsonl, `${rows.map((row) => JSON.stringify(row)).join("\n")}\n`);

const settled = status.getAllRunStatus(7);
assert.equal(settled.running.length, 0, "dead DSH child must not stay running");
const fixture = [...settled.completed, ...settled.failed].find(
  (run) => run.runId === "run_fixture",
);
assert.ok(fixture, "settled run must be reported");

// An unreadable session log falls back to "failed" rather than hanging.
assert.equal(fixture.status, "failed");
assert.ok(fixture.duration >= 3 * 3600 - 5, "duration should reflect elapsed time");

// A live PID must still be reported as running.
const liveStamp = formatStamp(new Date());
fs.writeFileSync(
  jsonl,
  `${rows
    .map((row) => JSON.stringify({ ...row, timestamp: liveStamp, run_id: "run_live" }))
    .map((line) => line.replace('"pid":999999', `"pid":${process.pid}`))
    .join("\n")}\n`,
);
const liveView = status.getAllRunStatus(7);
const live = liveView.running.find((run) => run.runId === "run_live");
assert.ok(live, "a live detached child must stay running");

console.log(
  "PASS: dead DSH child settles instead of running forever; live child stays running",
);
