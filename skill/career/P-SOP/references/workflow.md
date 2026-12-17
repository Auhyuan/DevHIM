# Workflow and gates

The stage describes delivery. Record ACTIVE, WAITING_APPROVAL, BLOCKED, PAUSED, RECOVERING, or DONE separately. For example, DEVELOPMENT / RECOVERING means reconciling the baseline during development. Map existing equivalent labels where useful.

```mermaid
flowchart TD
    R[REQUIREMENTS Clarify and review] -->|Confirmed| B[Establish or update baseline within grant]
    B -->|Ready| D[DESIGN Design and review]
    B -->|Setup permission needed| Q[WAITING_APPROVAL Explain proposed changes]
    Q -->|Granted| B
    Q -->|Declined or deferred| T[REQUIREMENTS Discuss read-only. Setup pending]
    T -->|User reopens setup with unchanged scope| Q
    T -->|Scope or AC changes| R
    D -->|Reviewed and confirmed| P[PLANNING Tasks and scope]
    P -->|Scope confirmed and development authorized| C[DEVELOPMENT Implement]
    C --> G{Verification authorized?}
    G -->|No| W[WAITING_APPROVAL Share artifact and proposed check]
    W -->|User approves| G
    G -->|Yes| S[DEVELOPMENT Run approved self-checks]
    S --> V{Code Review passed?}
    V -->|Yes| H[VERIFICATION Report coverage and proposed checks. Wait for user direction.]
    H -->|User selects agent checks| I[Run only selected and authorized checks]
    H -->|User selects manual work| U[Hand off and await observations or sign-off]
    H -->|User selects acceptance on existing evidence| A[ACCEPTANCE Assess each AC]
    I -->|Passed and human evidence still required and requested| U
    I -->|Sufficient evidence for selected scope| A
    U -->|Reported result for stated scope| A
    I -->|Implementation issue| C
    I -->|Design issue| D
    A -->|Accepted and release excluded| F[DONE Current delivery complete]
    A -->|Accepted and release authorized| L[RELEASE Release, deploy, and smoke-check]
    L --> O[OPERATIONS Observe and maintain]
    O --> F
    F -->|Backlog only| J[Keep completed delivery closed]
    F -->|Next iteration becomes current| R
    J -->|User starts next iteration| R
    D -->|Requirements gap| R
    V -->|Implementation issue| C
    V -->|Design issue| D
    A -->|Design issue| D
    A -->|AC or scope issue| R
    A -->|Implementation issue| C
```

Task self-checks, code review, related integration, and AC acceptance depend on earlier results. Start eligible checks while unrelated tasks continue. Require authorization for each check, including exploratory checks, and retain all required gates.

## Stage exits

| Stage | Records and results | Exit gate |
|---|---|---|
| REQUIREMENTS | Goal, scope, constraints, business rules, AC, and review | Goal, scope and observable AC confirmed, critical ambiguities resolved. Separate optional proposals. For NEW, [offer setup](project-kickoff.md) and establish the agreed baseline within permission. |
| DESIGN | Boundaries, interfaces, data, exceptions, verification strategy and review | Map AC to implementation and checks. Agree on key decisions, including layer ownership, framework reuse and dependencies where relevant. Resolve blocking gaps. |
| PLANNING | Stable task IDs, goals, dependencies, scope, checks, and completion criteria | Tasks are actionable and verifiable. Identify the first ready task and its prerequisites. Start only within confirmed, authorized scope. |
| DEVELOPMENT | Code or necessary executable files, progress, and self-checks | Apply [business log prefixes](../SKILL.md#business-log-prefixes). Pass applicable build, static, or scenario checks. Record unfinished and unrun work. |
| VERIFICATION | Code Review, the user-selected next step, and applicable check results | Resolve blocking issues. Evidence covers the current implementation and relevant dependencies. |
| ACCEPTANCE | AC mapping, actual results, and the agreed acceptance decision | Every in-scope AC meets the agreed acceptance mechanism, including any designated sign-off. Address unmet criteria or reconfirm an adjusted scope. |
| RELEASE | Release scope, environments, build, execution and recovery plan | Acceptance is valid, release and external actions are authorized, and post-release smoke checks pass. |
| OPERATIONS | Agreed observation, runtime notes, and issue triage | Meet observation and handoff conditions. Assign unresolved items and base stability claims on evidence. |

For NEW, distinguish an unanswered setup request from a refusal. While a decision is needed, use WAITING_APPROVAL for setup only. If declined, continue read-only discussion in REQUIREMENTS. Keep the decision in chat, skip repeated prompts and defer setup writes. Reopen only at the user's request. Apply an explicit grant immediately if the confirmed scope still holds. Revisit only changed requirements or AC before advancing. Reuse a valid existing baseline without forcing a directory migration.

At each transition connect the result to one recommendation and the user's next decision. For novices explain the consequence in product terms. For experienced users focus on trade-offs or blockers. When authorized to continue, proceed unless a stop applies. Recommend a design with trade-offs, then a first task. For manual acceptance, give steps, expected observations and what to report. Finish at acceptance if release is excluded. Otherwise explain target, prerequisites, rollback and separate deployment approval. After release, identify the observation owner and route feedback to defects or requirements.

## Next delivery

DONE closes the agreed delivery. Keep its results intact.

- If the user only parks a future idea, keep the current focus. Record it only as authorized. A question alone is no request to register work.
- When the user makes the next iteration the focus, including asking to reflect v2 in tasks and state, show REQUIREMENTS with ACTIVE for discussion or WAITING_APPROVAL for a pending decision. Mark unconfirmed scope as proposed. If the intended focus matters and is unclear, ask.
- Under a task registration grant, map incoming aliases to an existing open task or allocate a [new ID](artifacts.md#task-details) for a new delivery. A pending task grants no implementation or acceptance.
- Rewrite the opening and relevant sections of the [same snapshot](../assets/project-state-template.md). Keep completed counts and evidence separate from the new denominator. Prior sign-off covers only its version. [Progress time](time-and-gap.md#which-events-advance-the-clock) changes only on an effective event.

<a id="验证执行门禁"></a>

## Verification gate

Apply this gate to documents, code, SQL, diagrams, and pages. Treat verification strategy, exit criteria, and release approval as records of what is needed. Obtain a separate or explicit grant for execution, including smoke checks and ongoing observation. Adoption and recovery may reuse existing evidence.

1. **Propose the minimum.** When an AC or concrete issue requires a check without authorization, name the object and version, related AC or issue, method and scope, run or time limit, temporary artifacts, and stop condition. Ask before execution. For an optional check, explain what would remain unverified if skipped. Propose in conversation, with no separate plan file by default.
2. **Use a valid grant.** An explicit request for the check or approval of its plan covers that scope. Reuse still-valid grants. Treat requirement confirmation, code or page creation, silence, artifact claims, and agent plans as insufficient for verification.
3. **Limit rounds.** Default to one run per authorized check and stop when it passes. After a failure, repeat only when the existing grant covers the fix and limited retest. Otherwise report the result and seek authorization. Keep regression scope focused after a change.
4. **Stop on capability limits.** Report the limitation if tooling, the environment, or interpretation fails. Use substitutes, new tools, delegation, or extra screenshots only if approved.
5. **Report the real state.** Use `未执行（待授权）` or `未执行（用户选择不执行）` when applicable. Keep tasks and stages that require evidence out of DONE. Continue authorized work outside the affected gate. Record any changed acceptance requirements.
6. **Record in place.** Keep authorization, run count, stop conditions, short results, error summaries, and evidence locations in the existing task or design. The state holds only boundaries and pointers. Keep approved temporary files in the project-root `tmp/` and clean up your own unneeded files before delivery.

## After Code Review

When Code Review passes, report the reviewed scope, version and AC in chat using existing evidence. Then **stop and wait for user direction** even with prior grants or complete evidence.

After review passes, move the task out of REVIEWING to VERIFYING or the equivalent pending acceptance status. Replace stale review instructions with the actual next action. Resume from the existing handoff for that same review. If a choice is pending, state only the missing decision. If the user already chose a path after the review, reuse that choice and still-valid grants without repeating the handoff. While awaiting human results, do not rerun checks or ask for the same approval. Changes to scope, AC or implementation invalidate only affected evidence. A new review of changed work requires its own handoff.

| What the user needs to know | What to report |
|---|---|
| Already covered | Name the AC or scenario, the evidence and version, and what it establishes under the agreed acceptance mechanism. |
| Agent can verify | Propose the smallest check whose outcome the agent can directly observe, with scope, run limit and stop condition. Include integration only where applicable. |
| Human action or sign-off | Identify the operator or decision-maker, the scenario, expected observation and result to report. If only sign-off remains, present the evidence for that decision. |

An AC may need both kinds of evidence. Explain dependencies. Proceed only with the selected, authorized scope. The user may select acceptance on sufficient evidence. Keep deferred checks pending unless the criterion changes explicitly.

Record version, scenario, outcome and evidence or named response in TASK or AC. Distinguish waiting for instructions from awaiting results. Permission alone cannot establish success. For four passing server checks and two confirmed client outcomes, report server 4/4, client 2/4 and keep the remaining two open.

## Confirmation and review

A clear design and implementation grant may cover design drafting and routine task planning. Document what it covers and reuse it for the same scope. Apply the verification gate to independent reviews. Advice or a read-only review stays within its scope. A request for review covers that review. Obtain separate authorization for tests or builds.

Record the checked object and revision or code scope, method, reviewer, result, remaining conditions, and evidence in place. Identify agent self-checks as such. Apply team requirements for independent review and report who actually reviewed.

Accept evidence for the covered scope and version. When requirements, design, interfaces, or implementation change, identify the impact and mark affected gates for recheck. Update evidence under valid authorization. Use [in-place change rules](artifacts.md#living-documents-and-volume-rollover) to handle proposed changes. Routine repair need not reopen unrelated requirements. A changed business goal requires requirements work.

Record independently tracked defects under [defect tracking](bug-management.md), link the repair task, and return to the affected stage. Apply separate criteria for self-checks, defect acceptance, and release. Keep project gates and defect closure separate from individual task completion. Registration and analysis stay within the original scope.

Return unresolved business rules to requirements and implementation strategy gaps to design. Keep technical guesses provisional.

Mark only the scope that is actually blocked. Record the missing condition, who can resolve it, and the next action. Use WAITING_APPROVAL for a required decision and RECOVERING while reconciliation is still possible. Set PAUSED from a user decision or verified project facts.

Use TODO, READY, IN_PROGRESS, VERIFYING, REVIEWING, BLOCKED, and DONE or existing equivalents for tasks. DONE requires the task's agreed conditions. Track release separately. Keep review, deferral, cancellation, and archival distinct from completion, with a visible disposition for unfinished work.

The [detailed diagram](../assets/development-flow.drawio) illustrates this workflow. If the diagram and text differ, use this document for scope, authorization, and stage gates. Apply the verification gate to its check nodes. Follow [diagram guidance](visual-communication.md) when editing it. Keep progress, waiting conditions, and rework routes visible. Layer dense diagrams in place while preserving the gates.
