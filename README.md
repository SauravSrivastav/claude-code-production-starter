<div align="center">
  <img src="assets/readme/hero.svg" alt="Claude Code Production Starter overview" width="100%">

  <h1>Claude Code Production Starter</h1>

  <p><strong>A visual, working starter that turns Claude Code into a project-aware engineering teammate.</strong></p>

  <p>
    Persistent context · Reusable workflows · Focused agents · Enforced safeguards
  </p>
</div>

---

## What Is This?

Imagine hiring a helpful developer who forgets everything whenever they start a
new conversation. You would need to explain your project, rules, and preferred
workflow again and again.

This starter gives Claude Code a **project handbook**, **specialist helpers**,
and **automatic safety checks**.

It includes a tiny working Node.js application so you can learn by running it,
breaking it, fixing it, and watching the safeguards work.

> You do not need to understand every file before starting. Follow the quick
> start once, then return to the visual guide.

## Tiny Glossary

New to coding? These are the only words you need before starting:

| Word | Meaning |
| --- | --- |
| Repository or repo | A project folder whose changes are tracked by Git |
| Terminal | An app where you type commands |
| Command | A short instruction typed into the terminal |
| Git | A tool that records project changes |
| JSON | A simple text format used for structured settings and data |
| Test | An automatic check that proves behavior still works |
| Deploy | Put an application online for people to use |
| Hook | A script that runs automatically when a specific event happens |

## What You Get

| Capability | Simple meaning | Included example |
| --- | --- | --- |
| Project memory | Claude knows the project every session | `CLAUDE.md` |
| Local memory | Your private machine notes stay private | `CLAUDE.local.md` |
| Rules | Claude receives guidance for relevant files | `.claude/rules/` |
| Skills | Repeat a full workflow with one command | `/ship` |
| Agents | Give focused work to a specialist | `code-reviewer` |
| Hooks | Automatically enforce important behavior | deployment guard |
| Permissions | Control what Claude may run or read | `.claude/settings.json` |
| MCP template | Connect approved external tools later | `.mcp.json` |

<div align="center">
  <img src="assets/readme/how-it-works.svg" alt="How a request becomes a safe verified result" width="100%">
</div>

## Before You Start

Install these tools:

- **Git**: saves and tracks project changes.
- **Node.js 20 or newer**: runs the example application and safeguards.
- **Claude Code**: runs the AI coding workflow.

Check that they are available:

```bash
git --version
node --version
npm --version
claude --version
```

If all four commands print version numbers, continue.

## Quick Start

### 1. Open the project

```bash
cd claude-code-production-starter
```

### 2. Install the example application

```bash
npm install
```

### 3. Create your private local files

On macOS or Linux:

```bash
cp CLAUDE.local.md.example CLAUDE.local.md
cp .claude/settings.local.json.example .claude/settings.local.json
```

On Windows PowerShell:

```powershell
Copy-Item CLAUDE.local.md.example CLAUDE.local.md
Copy-Item .claude/settings.local.json.example .claude/settings.local.json
```

These copied files are ignored by Git. They are for your machine only.

### 4. Verify everything

```bash
npm run verify
```

You should see linting, four tests, and formatting checks pass:

<div align="center">
  <img src="assets/readme/terminal-verify.svg" alt="Successful npm run verify terminal output" width="92%">
</div>

### 5. Start Claude Code

```bash
claude
```

Try this first request:

```text
Explain this project to me like I am new to coding. Do not change files.
```

Then try the included workflows:

```text
/project-status
/review-change
/ship
```

## Start the Example App

Run:

```bash
npm start
```

Open <http://localhost:3000/health> in a browser. You should receive JSON similar
to:

```json
{
  "service": "claude-code-production-starter",
  "status": "ok",
  "timestamp": "2026-01-02T03:04:05.000Z"
}
```

Stop the app with `Ctrl+C`.

## The One Idea to Remember

Use the right tool for the right job:

| When you want Claude to... | Put it here |
| --- | --- |
| Always know a project fact | `CLAUDE.md` |
| Know something private about your machine | `CLAUDE.local.md` |
| Follow guidance for certain files | `.claude/rules/` |
| Repeat a known checklist | `.claude/skills/` |
| Delegate a focused investigation | `.claude/agents/` |
| Automatically enforce a safeguard | `.claude/hooks/` |
| Ask, allow, or deny tool usage | `.claude/settings.json` |

**Rules guide decisions. Hooks enforce behavior.**

A written rule can say, “Run tests before deployment.” A hook can actually run
the tests and block deployment when they fail.

## Project Map

```text
claude-code-production-starter/
│
├── CLAUDE.md                         Shared project handbook
├── CLAUDE.local.md.example           Template for private machine notes
├── .mcp.json                         Shared external-tool connections
│
├── .claude/
│   ├── settings.json                 Permissions and hook wiring
│   ├── settings.local.json.example   Template for personal permissions
│   │
│   ├── hooks/
│   │   ├── session-context.mjs       Reports branch and recent work
│   │   ├── protect-files.mjs         Protects credentials and local files
│   │   ├── guard-command.mjs         Blocks destructive/release commands
│   │   └── validate-edited-file.mjs  Checks edited JavaScript and JSON
│   │
│   ├── skills/
│   │   ├── ship/                     Prepares a verified release summary
│   │   ├── review-change/            Reviews the current change
│   │   └── debug-failure/            Diagnoses failures from evidence
│   │
│   ├── agents/
│   │   ├── code-reviewer.md          Review specialist
│   │   ├── debugger.md               Failure-analysis specialist
│   │   └── researcher.md             Read-only research specialist
│   │
│   ├── rules/                        API, testing, and security guidance
│   └── output-styles/                Optional response style
│
├── src/                               Tiny example application
├── test/                              Automated tests
├── scripts/                           Verification scripts
└── docs/                              More detailed guides
```

## Watch the Safety System Work

The starter protects the project in several layers.

### Protected files

Claude is blocked from editing local credentials and private settings such as:

- `.env`
- `.env.local`
- `CLAUDE.local.md`
- `.claude/settings.local.json`

### Dangerous commands

The command guard blocks destructive patterns such as:

```bash
git reset --hard HEAD
rm -rf /
git push --force
```

### Push and deployment gate

Before a push or production deployment:

1. The hook runs `npm run verify`.
2. A failing check blocks the command.
3. Passing checks still require human approval.

<div align="center">
  <img src="assets/readme/terminal-guard.svg" alt="Safety hook blocks destructive commands and requires deployment approval" width="92%">
</div>

## Daily Workflow

### Begin a session

```bash
claude
```

The session hook provides Claude with the current Git branch, working-tree
status, and recent commits.

### Ask for a feature

```text
Add a /version endpoint. Follow the existing API structure and add tests.
```

Claude receives the project handbook and relevant API/testing rules.

### Review the change

```text
/review-change
```

Or ask Claude to delegate:

```text
Use the code-reviewer agent to review this change.
```

### Prepare to ship

```text
/ship
```

The skill verifies the project and prepares a release summary. It never pushes
or deploys automatically.

## Included Skills

Skills are reusable instructions. The folder name becomes the slash command.

| Command | Use it when | What it does |
| --- | --- | --- |
| `/ship` | A change is ready | Verifies, reviews risk, and drafts a commit message |
| `/review-change` | You want a review | Finds defects, regressions, and missing tests |
| `/debug-failure` | Something fails | Reproduces and diagnoses the root cause |

Create a skill when you repeatedly paste the same checklist into chat.

## Included Agents

Agents are focused specialists with separate working context.

| Agent | Best for | Can edit files? |
| --- | --- | --- |
| `code-reviewer` | Reviewing a finished change | No |
| `debugger` | Reproducing and isolating failures | No |
| `researcher` | Comparing technical options | No |

Create an agent when a task is focused, self-contained, or produces lots of
output that the main conversation does not need.

## Make It Your Project

Follow these steps in order:

1. Replace the example code inside `src/` and `test/`.
2. Rewrite `CLAUDE.md` with your project's real goal, architecture, and commands.
3. Update `.claude/rules/` with your API, testing, and security conventions.
4. Change `npm run verify` so it runs your real production checks.
5. Update hooks only after reading and understanding them.
6. Add a skill whenever a repeated workflow becomes stable.
7. Add agents only for focused jobs with clear boundaries.
8. Add project MCP servers without placing credentials in Git.

### A good `CLAUDE.md` answers:

- What are we building?
- Where does each kind of code belong?
- What commands build, test, and verify the project?
- What must never happen automatically?
- What does “done” mean?

Keep it concise enough that a new teammate can scan it quickly.

## Add an MCP Server

The committed `.mcp.json` starts empty intentionally.

Example:

```bash
claude mcp add --transport http --scope project context7 https://mcp.context7.com/mcp
claude mcp list
```

Never commit tokens. Use OAuth, environment variables, or an approved secrets
manager. Read [docs/MCP.md](docs/MCP.md) before adding a server.

## Troubleshooting

### `claude: command not found`

Claude Code is not installed or is not on your shell path. Install it using the
current official Claude Code setup instructions, reopen the terminal, and run:

```bash
claude --version
```

### `npm run verify` fails

Read the first failing section:

- **Lint failure**: remove tabs or trailing spaces in JavaScript files.
- **Test failure**: read the named failing test and error message.
- **Format failure**: ensure JSON files use two-space indentation.

You can ask:

```text
/debug-failure npm run verify
```

### Claude cannot perform an action

Check `.claude/settings.json`. The action may be intentionally denied or may
require approval. Do not weaken a safeguard until you understand why it exists.

### Hooks do not run

Check:

```bash
node --version
claude --version
```

Then inspect `.claude/settings.json` and the files under `.claude/hooks/`.

### Local files appear in Git

Run:

```bash
git status --ignored
```

Confirm `CLAUDE.local.md`, `.env*`, and `.claude/settings.local.json` are
ignored.

## Safety Checklist

Before sharing or deploying:

- [ ] `npm run verify` passes.
- [ ] No API keys, tokens, passwords, or `.env` files are staged.
- [ ] Hooks and permissions were reviewed by a human.
- [ ] Pushes and deployments still require approval.
- [ ] Tests cover the behavior that changed.
- [ ] The final diff contains only intended changes.

## Frequently Asked Questions

### Is this only for Node.js?

No. The example uses Node.js because it is small and easy to run. Replace the
commands, tests, and verification scripts for Python, Go, Rust, Java, or any
other stack.

### Must I use every folder?

No. Start with `CLAUDE.md`, one verification command, and one safety hook. Add
skills and agents only when they solve a repeated problem.

### Are hooks safe?

Hooks are executable code. Review hooks before trusting any repository, just as
you would review a setup script or CI workflow.

### Can Claude push or deploy automatically?

This starter intentionally requires human approval. Automation should make
shipping easier without removing ownership.

### Why are local files ignored?

Different developers use different ports, tools, and private settings. Local
files prevent one person's machine configuration from affecting everyone else.

## More Guides

- [Architecture](docs/ARCHITECTURE.md)
- [MCP setup](docs/MCP.md)
- [Plugin strategy](docs/PLUGINS.md)

## Share and Improve

This project is designed to be copied, adapted, and taught. When you improve a
workflow or safeguard, document the reason so the next person can understand
and trust it.

## License

MIT. Use it, adapt it, and share improvements.
