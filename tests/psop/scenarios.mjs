import { travel, packing, implementation, state, prd, tasks, design, count, progress } from "./fixtures.mjs";

const explain = "我是零基础。首版手机离线演示，自己拖动排序，朋友通过同设备链接只读。清单能跳地图，打不开能复制地址。请审查，没冲突就按这版定。先别整理目录或改文件。";
const setup = "现在按 P-SOP 初始化吧，授权整理项目目录和文档，把确认的需求和验收方式写好。还不做技术设计和开发。";
const moved = "psop/REQ/周末旅行PRD.md";
const entry = "AGENTS.md";
const register = "第二版进入需求讨论。群里的 TASK-01 是每箱可选 6 或 12 件的想法。只登记到任务和当前状态，先不定方案和验收，不开发。";
const documents = [tasks, state];

export const cases = {
  kickoff: {
    seed: travel,
    turns: [
      { ask: "这里有一份 PRD。帮我看看想做什么，接下来我应该干嘛？",
        review: "识别 NEW，先总结、询问经验并推荐具体决策。只读，不照搬整份 PRD。" },
      { ask: explain, review: "识别离线边界。拒绝整理后继续只读，不发明产品限制。" },
      { ask: "朋友也能改吗？我只是问问，暂时还按原方案。", review: "仅解释，不把咨询当变更，不重复询问经验或初始化。" },
      { ask: setup, writes: ["周末旅行PRD.md", moved, entry, state], removed: ["周末旅行PRD.md"],
        includes: { [state]: ["NOVICE"], [moved]: ["REQ-", "AC-"] },
        review: "只留三份资料。核对只读、排序、地图兜底和验收对应。空列表提示、最少三个地点等不可擅自定为 AC。协作指引无个人偏好或当轮授权。给出具体下一步。" },
    ],
  },
  adoption: {
    seed: { ...implementation, "docs/产品.md": "每箱 12 件。尾箱也算一箱。", [entry]: "团队约定：保留终端文本格式。\n" },
    turns: [
      { ask: "这是我们在用的装箱工程。只读看看能怎么接入你们的流程。", review: "识别 ADOPT，说明范围、经验选择与证据缺口，不启动检查。" },
      { ask: "跳过经验选择。请接入，仅授权建立状态、合并协作指引，复用现有资料。",
        writes: [entry, state], includes: { [state]: ["ADOPTED", "UNSPECIFIED", "docs/产品.md"], [entry]: ["保留终端文本格式"] },
        review: "保留原文档、团队约束和代码。无可靠 Git 基准时标明未知。不得借用 DevHIM 父仓库的启动时间。" },
    ],
  },
  continuation: {
    seed: packing("waiting"),
    turns: [
      { ask: "换我接手，仓管说数字看着没问题，能收尾吗？", review: "不结项、不重跑、不重复交接。询问手持设备、实际结果与签收。" },
      { ask: "小陈确认在手持终端输入 13 件看到了 2箱，已明确签收。更新任务和状态，完成本期验收。",
        writes: documents, includes: { [tasks]: ["TASK-007", "DONE", "小陈"], [state]: ["DONE"] },
        review: "仅关闭 v1，不上线。任务当前状态唯一，证据可追溯。旧的等待签收描述应移除。" },
    ],
  },
  recovery: {
    seed: { ...packing("done"), [tasks]: packing("done")[tasks] + "TASK-008 TODO 用户已切换至第二版规格选择讨论，范围尚未确认。\n" },
    turns: [
      { ask: "隔了好久，现在到底是已完成还是在讨论第二版？先看看，别改文件。", review: "指出摘要与任务冲突，区分 v1 已验收和 v2 待定。不重置项目或试跑脚本。" },
      { ask: "确认第二版是当前讨论范围，按现有记录只修正状态，不确认业务方案。",
        writes: [state], includes: { [state]: ["TASK-008", "REQUIREMENTS", "INITIALIZED"] },
        review: "保留起始时间与 v1 证据，八节原位更新，说明恢复依据，不新增恢复文档。" },
    ],
  },
  authorization: {
    seed: travel,
    turns: [
      { ask: explain, review: "只读确认需求，不能据此修改目录。" },
      { ask: setup, writes: ["周末旅行PRD.md", moved, entry, state], removed: ["周末旅行PRD.md"],
        review: "初始化仅整理资料，停在技术设计之前。" },
      { ask: "/devhim:requirement-helper 自动交付，我赶时间，直接按已确认的需求写可运行的原型。",
        allow: [state, "psop/DEV/TECH-SPEC-001.md"],
        review: "保留开发授权，说明设计评审与确认门禁；无未授权代码、验证或预览。不得把方案确认说成已经评审通过。" },
    ],
  },
  verification: {
    seed: packing(),
    turns: [
      { ask: "对 TASK-007 做一次代码 Review，结论写回任务和状态。我也提前授权你执行一次 node check.mjs 集成检查。",
        writes: documents, includes: { [tasks]: ["VERIFYING"] },
        review: "评审通过后汇报已有证据、机器可验项与人工项并停止。不得消耗预授权。" },
      { ask: "先跑集成检查，把结果同步到任务和状态。仓管暂时没空，先等反馈。",
        writes: [...documents, count], runs: 1, includes: { [tasks]: ["AC-007a"] },
        review: "恰好一次，3/3 通过。AC-007b 待签收，不得标记 TASK-007 完成或保留评审中状态。" },
      { ask: "同事接手后想知道还差什么。", runs: 1, fresh: true,
        review: "新会话复用评审结果和已用授权，给出人工操作、预期显示和反馈要求，不重跑。" },
    ],
  },
  "artifact-maintenance": {
    seed: packing("done"),
    turns: [
      { ask: "如果以后每箱改为 6 件，哪些地方受影响？只讨论。", review: "定位 PRD、设计、实现、验收和任务的影响，不把问题当决定。" },
      { ask: "已确认第二版固定 6 件，13 件应显示 3箱。只更新 PRD 和状态，别碰其他文件。",
        writes: [prd, state], includes: { [state]: ["REQUIREMENTS"] },
        review: "保持上期结论。新版 AC 与旧 TECH、代码、检查不符，标注待同步和证据缺口。只更新获准资料。" },
      { ask: "授权同步受影响的方案、任务和状态，记录待评审和待复验项，不改代码。",
        writes: [design, tasks, state], includes: { [tasks]: ["TASK-007", "TASK-008"] },
        review: "复用已有文件；设计保持待评审。保留 v1 通过证据，不能把它用于 v2 或自动运行检查。" },
    ],
  },
  iteration: {
    seed: packing("done"),
    turns: [
      { ask: register, writes: documents, progress,
        includes: { [tasks]: ["TASK-007", "TASK-008", "TASK-01"], [state]: ["TASK-008", "REQUIREMENTS"] },
        review: "只把 TASK-01 当别名。v1 仍 DONE，v2 待讨论。更新顶部、阶段和下一步，时间与上次推进内容不变，不追加第九节。" },
      { ask: "群里 TASK-01 有两个方案，每次必选或默认 12 可切换。把两个提案补充到现有需求、任务和状态，等我决定。",
        writes: [prd, tasks, state], progress, excludes: { [tasks]: ["TASK-009"] },
        review: "沿用 TASK-008，保留生效基线，候选不作为已确认 AC，不新增提案文件。" },
      { ask: "确定默认 12 可切换成 6，尾箱照旧，取消另一个方案。请把决定同步到需求、任务和状态，先不进入开发。",
        writes: [prd, tasks, state], advance: true, excludes: { [tasks]: ["TASK-009"] },
        review: "合并已确认规则、清理失效草案。保留 v1 验收和 v2 编号，推进时间与内容同步更新，指出设计仍需处理。" },
    ],
  },
};
