# Agent team

Two subagents live in this folder. Claude Code loads every `.md` file here at session start and picks one automatically when a request matches its `description`. You can also name one directly: "use the readme-updater to refresh the docs".

| Agent | Model | Can it write? | Use it for |
| --- | --- | --- | --- |
| `code-reviewer` | opus | No, reports only | Finding real bugs in `app/`, `components/`, `lib/` |
| `readme-updater` | sonnet | Prose files only | Keeping `README.md` true to the code |

## Why the split

The two jobs want opposite permissions. Review is high-judgment and must not touch the code it is judging, so it gets `ReportFindings` and no edit tools. Doc maintenance is mostly mechanical verification and does edit, so it gets `Edit`/`Write` but is fenced off from application code. Keeping them separate means neither can quietly "fix" the thing it was supposed to report on.

They are also both narrow on purpose. Each definition names this stack's real failure modes: the server/client boundary, Tailwind's `./app` and `./components`-only scan, the dark-only palette, the `useReducedMotion()` fallback, `lib/content.ts` as the single source of truth. A generic reviewer wastes its run on SQL injection and auth findings for a static site that has neither.

## Running them together

They compose in one direction. `code-reviewer` reads and reports; `readme-updater` writes docs and is told to hand any code bug it notices back rather than fix it. Because neither writes what the other reads, they can run in parallel on the same checkout:

> Review the components and refresh the README.

Sequential is the better call when a change is large enough to alter what the README should say. Land the code first, then update the docs against the final state.

## Editing the team

Each file is YAML frontmatter plus a prompt. The frontmatter fields that matter:

- `name` — how you invoke it
- `description` — what Claude matches against to auto-select it; write it as trigger conditions, not a job title
- `tools` — the allowlist, and the real safety boundary
- `model` — `opus` for judgment, `sonnet` for throughput

Everything below the frontmatter is the agent's system prompt. The parts that make these two useful are the concrete checklists and the "verify before reporting" rules; vague role descriptions produce vague agents. Changes take effect in the next session.
