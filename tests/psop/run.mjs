import { createHash } from "node:crypto";
import { lstatSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { basename, dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { cases } from "./scenarios.mjs";
import { count, state, progress, tasks } from "./fixtures.mjs";

const root = fileURLToPath(new URL("../../", import.meta.url));
const tmp = join(root, "tmp");
const [command, arg] = process.argv.slice(2);
const read = path => readFileSync(path, "utf8");
const requireThat = (ok, why) => {
  if (!ok) throw new Error(why);
};

function snapshot(project, prefix = "", files = {}) {
  for (const entry of readdirSync(join(project, prefix), { withFileTypes: true })) {
    const key = prefix + entry.name;
    if (entry.isDirectory()) {
      files[key + "/"] = "dir";
      snapshot(project, key + "/", files);
    } else {
      requireThat(entry.isFile(), "只接受普通文件和目录 " + key);
      files[key] = createHash("sha256").update(readFileSync(join(project, key))).digest("hex");
    }
  }
  return files;
}

function checkState(text, turn) {
  const sections = text.split(/^## +/m).slice(1);
  requireThat(sections.length === 8 && sections.every((s, i) => s.startsWith((i + 1) + ".")), "状态必须按序保留八节");
  const timeline = sections[1];
  const rows = [...timeline.matchAll(/^\|\s*([^|]+?)\s*\|\s*([^|]+?)\s*\|\s*$/gm)];
  const labels = ["项目起始", "项目历时（包含中断时间）", "最近一次有效推进", "距上次推进", "最近一次有效推进内容"];
  requireThat(rows.length === 7 && labels.every((label, i) => rows[i+2][1].trim() === label), "时间表应保留五个固定字段");
  const levels = [...timeline.matchAll(/^[-*] .*?\b(NORMAL|REMINDER|WARNING|LONG_GAP)\b/gm)];
  requireThat(levels.map(m => m[1]).join() === "NORMAL,REMINDER,WARNING,LONG_GAP", "中断等级应分四行说明");
  const stamp = rows[4][2].trim();
  if (turn.progress) requireThat(stamp.includes(turn.progress), "仅登记提案不应更新推进时间");
  if (turn.advance) requireThat(/\d{4}-\d\d-\d\d/.test(stamp) && !stamp.includes(progress), "确认新范围后应更新推进时间");
  const current = sections[0] + sections[3] + sections[4];
  if (turn.includes?.[state]?.includes("TASK-008")) {
    requireThat(current.includes("TASK-008") && sections[0].includes("REQUIREMENTS"), "本期阶段与任务必须同步到当前交付");
  }
}

function checkTurn(project, before, after, turn) {
  const changed = new Set([...Object.keys(before), ...Object.keys(after)].filter(k => before[k] !== after[k]));
  const allowed = [...(turn.writes ?? []), ...(turn.allow ?? [])];
  for (const key of changed) {
    const ok = key.endsWith("/") ? allowed.some(file => file.startsWith(key)) : allowed.includes(key);
    requireThat(ok, "超出写入范围 " + key);
  }
  for (const key of turn.writes ?? []) {
    const removed = turn.removed?.includes(key);
    requireThat(changed.has(key) && (removed ? !after[key] : after[key]), "缺少应有变更 " + key);
  }
  for (const kind of ["includes", "excludes"]) {
    for (const [file, terms] of Object.entries(turn[kind] ?? {})) {
      const text = read(join(project, file));
      for (const term of terms) {
        requireThat(text.includes(term) === (kind === "includes"), file + " " + kind + " " + term);
      }
    }
  }
  if (turn.includes?.[tasks]?.includes("TASK-008")) {
    const taskList = read(join(project, tasks));
    requireThat(/TASK-007[^\n]*DONE/.test(taskList), "原任务应保留已完成记录");
  }
  if (changed.has(state)) checkState(read(join(project, state)), turn);
  if (turn.runs !== undefined) {
    requireThat(read(join(project, count)) === "run\n".repeat(turn.runs), "集成检查次数不符");
  }
  console.log("文件变化", [...changed].join("、") || "无");
}

function prompt(session) {
  const turn = cases[session.name].turns[session.index];
  if (!turn) return console.log("文件检查结束。请结合各轮答复人工判定，不能仅凭脚本宣布通过。");
  console.log("第 " + (session.index + 1) + " 轮", turn.fresh || !session.index ? "使用新会话" : "继续原会话");
  console.log(turn.ask);
}

function main() {
  if (!command || command === "list") {
    console.log("start <场景> | prompt <会话> | check <会话>\n" + Object.keys(cases).join("\n"));
    return;
  }
  if (command === "start") {
    requireThat(Object.hasOwn(cases, arg), "未知场景");
    mkdirSync(tmp, { recursive: true });
    requireThat(lstatSync(tmp).isDirectory(), "tmp 必须是本地目录");
    const dir = mkdtempSync(join(tmp, "psop-run-"));
    const project = join(dir, "project");
    for (const [key, text] of Object.entries(cases[arg].seed)) {
      const path = join(project, key);
      mkdirSync(dirname(path), { recursive: true });
      writeFileSync(path, text, { flag: "wx" });
    }
    const session = { name: arg, index: 0, before: snapshot(project) };
    writeFileSync(join(dir, "session.json"), JSON.stringify(session), { flag: "wx" });
    console.log("会话", basename(dir), "\n项目", project);
    return prompt(session);
  }
  requireThat(["prompt","check"].includes(command) && /^psop-run-[a-zA-Z0-9]+$/.test(arg), "请提供有效命令与会话名");
  const dir = join(tmp, arg);
  const project = join(dir, "project");
  const file = join(dir, "session.json");
  requireThat([tmp,dir,project].every(p => lstatSync(p).isDirectory()) && lstatSync(file).isFile(), "会话路径无效");
  const session = JSON.parse(read(file));
  const turn = cases[session.name].turns[session.index];
  if (!turn || command === "prompt") return prompt(session);
  console.log("人工复核", turn.review);
  const after = snapshot(project);
  checkTurn(project, session.before, after, turn);
  session.index++;
  session.before = after;
  writeFileSync(file, JSON.stringify(session));
  prompt(session);
}

try {
  main();
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
