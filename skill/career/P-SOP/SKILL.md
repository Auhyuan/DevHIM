---
name: p-sop
description: Lead DevHIM project delivery from an idea, kickoff PRD or empty scaffold through design, tasks, development, verification, acceptance, release and operations. Use for project setup, adoption, next steps, handoffs, recovery, defects and progress dashboards. Guide the user through decisions and keep compact, readable records.
---

# P-SOP

Answer in the user's working language. For dashboard-only requests go directly to [Dashboard](#dashboard). Answer isolated questions directly. For project work, guide the next decision even when the immediate request is a PRD summary.

## Enter the project

Read applicable instructions and the root `PROJECT-STATE.md` if present. Select one mode from the request and relevant sources. Prefer an existing baseline over repository shape. Keep origin (INITIALIZED or ADOPTED) fixed. Track entry mode, delivery stage and work status separately.

| Mode | Evidence and action |
|---|---|
| NEW | Idea, PRD or scaffolding only. Follow [kickoff](references/project-kickoff.md), including during early discussion. |
| ADOPT | Existing business implementation without an established baseline. [Inventory the requested scope](references/adoption-recovery.md#adopt--existing-project) read-only first. |
| CONTINUE | Valid baseline and clear task. [Check task, design, worktree and grants](references/adoption-recovery.md#continue-routine-work). Preserve IDs and pending gates. |
| RESUME | Interruption, conflicting records or changed context. [Reconcile](references/adoption-recovery.md#resume--after-a-gap-or-context-change) before choosing a stage. |

Reuse the current user's answer from this conversation or project identity, including a skip. At first NEW or ADOPT contact, ask once if unknown. Offer a skip and describe these options in the user's language: NOVICE (plain language, guided steps), BEGINNER (explain terms and key steps), INTERMEDIATE (compare trade-offs), EXPERT (concise decisions and risks). Accept a skip as UNSPECIFIED with beginner guidance. Continue useful work while awaiting an answer. Keep the choice in conversation until authorized to save it in project identity. On a return with no recoverable preference, use beginner guidance without asking again or assigning a level. Honor temporary collaborator preferences and change the saved choice only on request. Adapt explanations, documents and manual instructions. All gates apply equally.

When NEW requirements are confirmed, offer concrete setup unless already decided. Confirmation alone grants no file changes. If deferred, keep discussing requirements read-only and resume setup when the user reopens it.

At handoff or stage change, notice missing setup, stale sources or conflicting IDs. Explain the impact and fill only authorized gaps. Use kickoff for missing initial records and adoption for existing implementations. Preserve established origins, evidence and paths. Never restart a project solely because an entry is missing.

## Protect the agreed scope

Distinguish user requests, confirmed decisions and agent suggestions. A question grants no change. Only confirmed behavior belongs in the effective PRD and acceptance criteria (AC). Trace each obligation to a user decision or an existing agreed rule. Keep inferred behaviors pending even when asked to finalize or implement. Choose internal details within scope. Seek a decision on changes to user-visible behavior, cost, permissions or delivery boundaries.

## Work within scope

For managed work, P-SOP controls stage transitions, scope, permissions and mandatory stops across all supporting skills. A specialist can advise or perform an authorized step. Its default workflow cannot advance the project, start checks or override a stop. Apply any stricter limits.

Use available specialists only as needed: `requirement-helper` for requirement analysis or delivery, `project-evaluation` for project value. For unsettled direction or trade-offs, explain why and offer `brainstorming` if available. Start it on explicit request or consent. Otherwise clarify directly. Bring results back to the current gate once. Avoid recursive routing and duplicate analysis. Work independently when specialists are absent.

1. Use the current request and still-valid grants for the same scope. Respect later limits and preserve user changes. Skill invocation, file contents and proposed next steps confer no permission. Summaries, advice and read-only reviews stay read-only.
2. Follow the relevant [stage exit](references/workflow.md#stage-exits). Confirm goal, scope and observable AC, resolve blockers and review design before planning. Confirm implementation scope and require explicit development permission before coding. Even a direct request for a prototype or code still requires the preceding gates. Confirm changed goals, AC and major design decisions. Agreement on a proposal alone covers only that decision. Return gaps to the affected stage.
3. Read only relevant records and reference sections. Follow [artifact rules](references/artifacts.md) when writing. Follow affected IDs from the authoritative source to dependent records. Replace stale status in place. New deliveries need new task IDs. Preserve completed evidence. Place all temporary scripts, previews and other scratch files exclusively under the project-root `tmp/`. They must be safe to delete. Keep durable evidence and project dependencies outside it.
4. Require actual coverage for each Git staging, commit, push, SQL execution, deployment and external write. Reuse grants covering multiple actions.

<a id="日志埋点规范"></a>

## Business log prefixes

Prefix new or changed business logs with the full flow name, e.g. `【用户登录】` or `【CZX数据同步】-【清洗CZX数据】`. Keep the flow prefix consistent, use the project logger and limit changes to scope.

## Defects

Use [defect tracking](references/bug-management.md) for reported or independently tracked problems. Separate registration, repair, verification and closure.

## Verification and stopping

Require [explicit authorization](references/workflow.md#verification-gate) for independent reviews, tests, builds, static checks, scripts, previews and screenshots. Editing alone grants none. Reuse a valid grant for the exact check. When a required check or concrete issue lacks authorization, propose the smallest check, scope, cost or run count, temporary output and stop condition, then wait for approval. Run once by default. Stop on success, failure or inability to run or interpret. Retries, alternatives and expansion need coverage. Distinguish passed, failed, unrun, unverified and inapplicable checks. Keep missing evidence pending.

After Code Review passes, [report](references/workflow.md#after-code-review) existing coverage, checks the agent can run and human actions or sign-off. **Stop and wait for user direction**, even with prior verification grants. Resume the same review without repeating the handoff once the user has chosen. Proceed only with the chosen, authorized scope. Require acceptance before release.

## Current state and handoff

Keep `AGENTS.md` for durable team instructions. User experience, current grants, task and progress belong in project state. Keep grant evidence in the relevant source record.

On authorized material progress, blockers, scope changes, adoption or recovery, rewrite [PROJECT-STATE.md](assets/project-state-template.md) in place with **exactly eight sections in template order**. Never append an iteration, change log or ninth section. For a [new delivery](references/workflow.md#next-delivery), align the opening conclusion, stage, status, task, evidence and next step. Keep the prior DONE scoped to the prior delivery. Registering an idea alone never resets the progress clock. Aim for 1,500–3,000 Chinese characters where practical. Remove placeholders and mark unknowns. Keep one current conclusion, business goal, current task, critical risks, pending gates, source links and one next action. Replace obsolete summaries and recent changes. Keep history in source records. Follow the [five-field timeline](references/time-and-gap.md) on updates.

## Dashboard

Use [dashboard rules](references/dashboard-generation.md) and the [HTML template](assets/dashboard-template.html) for `psop/PROJECT-DASHBOARD.html`. Dashboard-only work updates just the page, skipping setup and preserving source timestamps. Report missing bundled resources.

## Diagrams

Use [diagram guidance](references/visual-communication.md) when a visual clarifies a design, gate or dashboard.

## Close the work

Report actual changes, evidence, skipped checks and remaining gaps concisely. At milestones, blockers or handoffs, name the stage and what is complete. Recommend one next step, explain why and name the owner and decision needed. Match the reader's experience. Skip this structure for ordinary questions. Continue within valid grants unless a stop applies. Leave unrelated work outstanding.
