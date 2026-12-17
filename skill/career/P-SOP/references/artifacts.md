# Artifacts, readability, and maintenance

## Minimal layout

```text
project/
├── AGENTS.md                         Project entry instructions
├── PROJECT-STATE.md                  Current delivery snapshot
├── PROJECT-MANIFEST.md               Optional; existing sources can serve this purpose
├── psop/
│   ├── PROJECT-DASHBOARD.html         Optional current snapshot
│   ├── REQ/PROJECT-SPEC-001.md        Requirements, AC, scope, review, confirmation
│   ├── DEV/
│   │   ├── TECH-SPEC-001.md           Technical design and design review
│   │   ├── TASKS-001.md               Tasks, checks, review, and acceptance
│   │   └── DATA/                     Necessary executable database artifacts
│   └── OPS/
│       ├── OPERATIONS-001.md          Release and current operations
│       └── ISSUES-001.md              Operational issues and outcomes
└── tmp/                              Disposable checks and output
```

Create only useful records for the current stage. Follow [kickoff](project-kickoff.md) for NEW. Retain established names, formats and paths for existing projects. Link authoritative sources from the state. Follow the project's stack for source and test layout. Within authorized setup, add or merge a short root `AGENTS.md` entry for P-SOP, state-first reading, scoped sources and permissions. Preserve local instructions and skip equivalent guidance. Change `AGENTS.md` only during setup, for lasting convention changes or on explicit request. Point to project state for changing context. Never hard-code personal experience, current tasks, temporary grants or blockers into team rules.

## Where information belongs

| Authority | Maintained facts |
|---|---|
| PROJECT-SPEC / PRD and AC | Confirmed purpose, in-scope and excluded work, business rules, stable REQ and AC IDs, observable acceptance criteria, review, and confirmation |
| TECH-SPEC | Goal and AC mapping, implementation boundaries, interface, data and state changes, timeouts, retries, idempotency, exceptions, dependencies, risks, checks, design review, and confirmation |
| TASKS | Index, current tasks, self-checks, code review, integration results, AC acceptance, completion facts, and evidence locations |
| OPERATIONS | Version, environment, actual releases, deployment prerequisites and permissions, operation and recovery, smoke checks, monitoring, and troubleshooting |
| ISSUES | Source, impact, disposition, and related REQ, BUG, TASK, or RELEASE links |
| BUGS and optional INDEX | BUGS holds defects and closure evidence. INDEX holds navigation and status summaries. A small index can live at the top of BUGS. |
| Implementation and evidence | Code establishes what exists. Versioned checks establish observed results. Neither changes the agreed scope. |
| PROJECT-STATE | Current delivery, stage, focus, user preference, permission boundaries, gaps and next action. Link to supporting records. |
| PROJECT-DASHBOARD | Derived display only. Refresh under a valid grant. Never use it as approval or proof. |

Keep a short scope, material revision, latest change and reason, and related links in each active volume. Record confirmations and reviews in place. Keep decisions, essential evidence, boundaries, and next actions. Remove placeholders, drafting prompts, verbose transcripts, routine tool output, and redundant process notes. Retain operating or reproduction steps necessary to use the record.

### Task details

Index each task by ID, goal, related AC, dependencies, and status. For the current task, record inputs, affected scope, implementation constraints, applicable checks, completion criteria, and results. Name tasks by action and outcome. Example:

```text
TASK-004 — Detect timeouts and protect terminal states
AC: AC-004 through AC-006. Dependencies: effective design and downstream idempotency.
Scope: identified scan, retry, and callback handlers. Ownership checked.
Constraints: one retry at most. A late callback cannot overwrite a terminal state.
Current: implementation in progress. Build and scenario checks not run.
Authorization: pending. Proposed checks are time boundaries, concurrent scans,
duplicate callbacks, and retry exhaustion.
Done: applicable checks and code review pass, with evidence for the current version.
```

Before assigning IDs, match incoming work by goal against the current queue and transferred entries. Reuse the open ID, including across agents. For an independent goal or any follow-up delivery after completion, including an enhancement or regression repair, allocate a new task ID. Continue the existing sequence and padding across volumes. Link the prior task and retain its completion evidence. A follow-up on the same feature never overwrites a completed delivery. Map external labels to canonical IDs in TASK. Never restart numbering in a handoff. Resolve ambiguous matches before merging. Exclude canceled, merged and superseded tasks from completion counts.

Follow [defect tracking](bug-management.md) for issues and closure. TASK holds actual repairs and evidence linked by stable BUG IDs. One task may cover related defects.

Keep one current status per task. Replace obsolete waiting messages and next steps as results arrive. Keep concise dated facts for checks, decisions and sign-off. After integration passes, replace “integration pending” with its result and the remaining human action. At closure retain outcome, version, evidence and necessary rationale. Do not append successive full status reports. Preserve immutable history and required audit logs.

### Traceable evidence

Record the object and version, method or command actually used, time, outcome, essential output, remaining gaps, and evidence location. Distinguish unrun checks from evidence. Link AC to design, tasks, and acceptance by stable IDs. Use paths, sections, or existing entries when IDs are missing, and add only the mapping the task needs. Preserve the meaning and confirmation of existing requirements.

Record verification scope, run count, stop conditions, and authorization in the current task or design. Treat the checklist as a list of checks the work may require. Keep only a short boundary and pointer in the state. Avoid separate verification logs.

Compute task completion only from unique current tasks within the confirmed scope and label any effort weighting. Exclude past deliveries, canceled work, and out-of-scope tasks. Avoid using feature counts as task counts or project progress.

## Separate artifacts on demand

- Use API-SPEC, ERD, state or sequence diagrams when integration, tooling, or independent editing calls for them. Embed simple diagrams and models in the design. Reuse generated contracts where present.
- For executable database changes or fresh-database initialization, follow [Database SQL](database-sql.md). Reuse the project's authoritative database entry points.
- Keep deployment configurations, builds, container files, and scripts in their actual engineering directories. Reference versions and uses from operations notes. Exclude binary copies, secrets, and live credentials from P-SOP records.
- Create a structure index only when current records cannot explain project, parts, modules, and features. Reuse names and IDs and mark unknowns.
- Read [diagram guidance](visual-communication.md) for visual artifacts. Embed supporting diagrams in the corresponding living document where practical. Keep underlying gates and acceptance evidence available.

Treat suggested paths and filenames as defaults. Reuse other skills' formats if the result is readable, evidence is locatable, and each fact has one maintenance location.

## Triage issues and defects

Handle immediate coding corrections, script failures, and environment issues in the relevant task. For user-reported defects, regressions, and independently tracked product problems, use [defect tracking](bug-management.md) whether found during development, acceptance, or operations. Mark uncertain product reports as unconfirmed.

Operational feedback can start in ISSUES or an existing tracker. After triage keep only its origin, disposition, and links there. Put confirmed new requirements in REQ and design and implementation in DEV. Track implementation, acceptance, and actual releases separately. Keep unconfirmed suggestions outside the agreed scope.

<a id="living-documents-与分卷"></a>

## Living documents and volume rollover

Replace the current snapshot on update. Keep one effective entry per goal and append independent goals. Keep read-only discussion in chat. For authorized proposals record reason, impact and open decision in place. Preserve the effective baseline until confirmed.

On confirmation follow only affected IDs from REQ/AC through TECH, TASK, applicable BUG entries, then state. Update the source first. Reconcile impacted versions, implementation gaps and checks before summarizing. Keep unaffected evidence. Mark obsolete checks for recheck without running them automatically. Resolve conflicts by authority for that fact and applicable version. If unresolved, name both sources, the impact and who decides. Keep affected gates pending. Report needed edits outside the write grant in chat. Never propagate a guessed resolution. Preserve IDs on rename. Record dispositions for removed, merged or superseded items. Never reassign retired REQ, AC or TASK IDs to another item. Update the existing task index before citing a new task in state. Keep implementation, verification and release separate.

Merge approved changes into the active entry. Remove rejected and superseded draft text from live records within the write grant. Retain only necessary rationale, disposition and evidence links. Respect required audit history and sealed volumes. Ordinary changes need no separate proposal file or change ID.

At **8,000 body characters or 300 non-empty lines**, trim duplication during authorized maintenance. Around **12,000 characters or 500 non-empty lines**, assess rollover before appending. Adjust for information density. When needed and authorized, split at complete entries. Otherwise identify the proposed boundary. State and dashboard stay single snapshots.

1. Start the next numbered volume. Carry over open entries, stable IDs, and enough current context to continue.
2. Keep completed details and historical evidence in the old volume. Summarize or link them in the new one. Include current design decisions in enough detail to avoid rereading all prior volumes.
3. Record the seal date, transferred scope, and successor path in the old volume, then stop routine edits there.
4. Point the state to the new volume and current entries. Check links in both directions, stable IDs, statuses, and the counting basis. Count a transferred task once.

Correct old factual errors in the current volume with a source link. Add an erratum if the team requires it. Track volume number separately from material revision. Rollover, reading, and formatting count as neither revisions nor rework.

Apply the tooling's rules to executable migrations and contracts. Use the document thresholds for prose records. Consult Git history on demand and require actual authorization for staging or committing.
