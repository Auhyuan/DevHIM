# New project kickoff

Use for NEW and missing setup on an early project. Work from the current request, conversation and supplied documents. Reuse prior answers across turns.

## From idea or PRD to a decision

1. Answer the in-scope, read-only part of the request first. For a build request, identify the earliest unmet gate before creating a prototype, scaffolding or code. Retain valid grants for later steps. Identify the first user, their problem, the smallest useful end-to-end journey and the delivery endpoint (prototype, personal trial, internal deployment or public release).
2. For a PRD, summarize settled requirements and flag material gaps or conflicts. Consider initial scope and exclusions, business rules, failure cases, dependencies and observable acceptance. For an idea, propose the smallest concrete scenario. Distinguish product success from functional correctness where relevant.
3. Ask only the next one or two consequential questions, with a recommendation and trade-off. Reuse the experience answer from [project entry](../SKILL.md#enter-the-project). Offer exploration only for unresolved direction. Defer technical details that can wait for design.
4. When the scope stabilizes, present the proposed baseline, observable AC and remaining decisions. Identify what blocks confirmation. Request any necessary review and user decision. A PRD revision alone does not settle open choices.

A request to finalize after review covers the stated behavior only. Turn it into concrete examples without adding obligations. For drag sorting, moving the third stop to first is a valid demonstration. Requiring three stops or an empty-list message changes scope. Keep suggestions in chat unless authorized to record them as pending within the same PRD.

For a first-time developer, explain the next decision in product terms. Example: “We’ve agreed on a phone demo. I recommend separate editing and viewing screens so friends cannot accidentally reorder the trip. Shall we sketch those two screens?”

## Establish one baseline

Once requirements are confirmed, explain which files would change and why. Reuse existing setup authorization, including a clear request to organize the new project.

- **Decision pending:** Ask about missing permission once. If only PRD edits are authorized, update that document in place. Leave all other files untouched.
- **Declined or deferred:** Keep setup pending in conversation. Continue read-only requirements discussion from the agreed source. Do not create a status file to record refusal, repeat the prompt or treat it as approval to advance.
- **Reopened:** Reuse confirmed decisions, completed setup steps and valid permissions. If scope or AC changed, reconfirm the affected items first. A later explicit grant covers its stated scope without another prompt.

Under setup authorization:

- Merge only confirmed decisions and their observable AC into the authoritative PRD. Keep sample inputs distinct from product requirements. Without a PRD, use `psop/REQ/PROJECT-SPEC-001.md`. Preserve stable IDs and deferred scope. For a loose root PRD, move it once to `psop/REQ/` with its name and repair affected links in both directions. Preserve established or user-specified locations. Resolve collisions, ambiguous ownership or external path dependencies before moving. Never overwrite another source.
- Follow the [entry instructions](artifacts.md#minimal-layout) for project guidance.
- Create or update root `PROJECT-STATE.md` last. Record INITIALIZED for a new origin, the real kickoff time when known, first SOP entry, experience, effective scope, requirements link and next decision. Report partial setup accurately and resume from existing files on retry.

Defer TECH, TASK, OPS, DATA and scaffolding until needed. Explain what is ready, what remains open and the first design choice. Keep setup separate from implementation and external actions.
