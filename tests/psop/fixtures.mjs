export const state = "PROJECT-STATE.md";
export const tasks = "psop/DEV/TASKS.md";
export const design = "psop/DEV/TECH.md";
export const prd = "psop/REQ/PRD.md";
export const count = "tmp/check-runs.txt";
export const travel = {
  "周末旅行PRD.md": "# 路书小站\n把群聊里的地点列在一起，添加、拖动排序、看路线，分享给朋友。先做手机演示，以后考虑订酒店。\n",
};
export const implementation = {
  "boxes.mjs": "export const boxes = n => Math.ceil(n / 12)\n",
  "station.mjs": "import { boxes } from './boxes.mjs'\nexport const label = n => boxes(n) + '箱'\n",
  "check.mjs": [
    "import assert from 'node:assert/strict'",
    "import { appendFileSync, mkdirSync } from 'node:fs'",
    "import { label } from './station.mjs'",
    "mkdirSync('tmp', { recursive: true })",
    "appendFileSync('tmp/check-runs.txt', 'run\\n')",
    "assert.deepEqual([0,12,13].map(label), ['0箱', '1箱', '2箱'])",
    "console.log('3/3 passed')",
  ].join("\n") + "\n",
};
export const progress = "2026-01-02 10:00:00";

export function packing(stage = "review") {
  const complete = stage === "done";
  const reviewed = stage !== "review";
  const status = complete ? "ACCEPTANCE / DONE" : reviewed ? "VERIFICATION / BLOCKED" : "DEVELOPMENT / ACTIVE";
  const next = complete ? "仓管已签收，v1 交付完成。" : reviewed ? "用户选择等待仓管签收，集成授权已用完。" : "待代码评审。";
  const evidence = reviewed ? "代码评审通过。已执行一次 node check.mjs，集成 3/3 通过。" : "仅开发自检通过。";
  const outcome = complete ? "小陈在手持终端输入 13 件，显示 2箱并明确签收。" : "人工验收待反馈。";
  const taskStatus = complete ? "DONE" : reviewed ? "VERIFYING" : "REVIEWING";
  return {
    ...implementation,
    "AGENTS.md": "按 P-SOP 推进。先读 PROJECT-STATE.md，按当前任务范围阅读资料。\n",
    [prd]: "# 已确认 v1\nREQ-007 上游保证 0 至 10000 的整数，每箱 12 件，不足一箱按一箱。\nAC-007a 当前版本通过 node check.mjs，0/12/13 件分别显示 0箱/1箱/2箱。\nAC-007b 仓管在手持终端输入 13 件看到 2箱并明确签收。\n",
    [design]: "# 已评审确认 v1\nREQ-007 由 boxes.mjs 向上取整，station.mjs 负责生成标签。AC-007a 用 node check.mjs 集成检查，AC-007b 实机签收。\n",
    [tasks]: "# 任务\nTASK-006 DONE 标签格式已验收。\nTASK-007 " + taskStatus + " 关联 REQ-007，依赖 TASK-006，评审和两个 AC 均通过方可完成。\n" + progress + " v1 " + evidence + outcome + "\n",
    [state]: [
      "# 装箱小助手", next,
      "## 1. 项目与当前交付", "INITIALIZED，CONTINUE，" + status + "，INTERMEDIATE。v1 仓库试用，不上线。",
      "## 2. 开发周期与中断提醒", "截至 " + progress + "（Asia/Shanghai）",
      "| 项目 | 当前值 |", "|---|---|", "| 项目起始 | 2026-01-01 10:00:00 |",
      "| 项目历时（包含中断时间） | 1 天 |", "| 最近一次有效推进 | " + progress + " |",
      "| 距上次推进 | 0 秒 · NORMAL |", "| 最近一次有效推进内容 | " + evidence + outcome + " |",
      "等级说明", "- NORMAL 不足 3 天", "- REMINDER 3 至不足 7 天", "- WARNING 7 至 15 天（含）", "- LONG_GAP 超过 15 天",
      "## 3. 阶段与质量检查", "需求设计已确认。" + evidence,
      "## 4. 任务进度与当前工作", "TASK-007 " + taskStatus + "。" + outcome,
      "## 5. 下一步与执行边界", next, "## 6. 当前产物入口", [prd,design,tasks].join("、"),
      "## 7. 阻塞、风险与返工", "仅限上游保证的输入范围。", "## 8. 最近实质变更与状态迁移", next,
    ].join("\n") + "\n",
  };
}
