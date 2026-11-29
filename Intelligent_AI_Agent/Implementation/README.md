# Intelligent Test Planning AI Agent

The workspace provides Test Strategy, Test Plan, and Test Case screens with a shared navigation bar and connection settings. Strategy and Plan download as PDF; Test Cases download as Excel.

## URL

- **Production (Vercel):** `https://ai-srs-23.vercel.app` — the workspace and its three agent deployments are publicly accessible; no share token is required.
- **Local development:** `http://127.0.0.1:5180` — available only on this computer while `npm run dev` is running; it is not a public or always-on URL.

## Run

Node.js 20+ is required. In this folder, run:

```powershell
npm install
npm run dev
```

Open `http://127.0.0.1:5180`. The app uses the existing `.env` in this folder. Required settings are `JIRA_BASE_URL`, `JIRA_EMAIL`, `JIRA_TOKEN` (or `JIRA_API_TOKEN`), and `GROQ_API_KEY`. Credentials stay on the backend.

The three agents and their source, templates, and tests are kept under `agents/`.

## Vercel

The workspace and each agent are separate Vercel projects because they have independent frontends and API functions. The Vercel projects `ai`, `intelligent-test-strategy-ai-agent`, `intelligent-test-plan`, and `intelligent-test-case-ai-agent` are configured for this repository. If recreating them, use the same Git repository and these **Root Directory** values. The three agent deployments are supporting services embedded in the workspace; share only the workspace production URL with users.

Set each project's **Root Directory**:

| Project | Root Directory |
| --- | --- |
| Workspace (`ai`) | `Intelligent_AI_Agent/Implementation` |
| Strategy | `Intelligent_AI_Agent/Implementation/agents/strategy/Implementation` |
| Plan | `Intelligent_AI_Agent/Implementation/agents/plan/Implementation` |
| Cases | `Intelligent_AI_Agent/Implementation/agents/cases/Implementation` |

Each project includes its own Vercel API handler and build configuration. In **Settings → Environment Variables**, set the following for Production on all four projects:

- `JIRA_BASE_URL`
- `JIRA_EMAIL`
- `JIRA_TOKEN` (or `JIRA_API_TOKEN`)
- `GROQ_API_KEY`

In the workspace project's Production environment, set `VITE_STRATEGY_AGENT_URL`, `VITE_PLAN_AGENT_URL`, and `VITE_CASES_AGENT_URL` to the respective deployed agent URLs. The current Production values are:

- `VITE_STRATEGY_AGENT_URL=https://intelligent-test-strategy-ai-agent.vercel.app`
- `VITE_PLAN_AGENT_URL=https://intelligent-test-plan.vercel.app`
- `VITE_CASES_AGENT_URL=https://intelligent-test-case-ai-agent.vercel.app`

These `VITE_` variables are included in browser code, so use them only for public agent URLs, never for secrets. Redeploy the workspace after changing them.

Vercel hosting means you do not need to keep a local command running; availability depends on your Vercel account and plan.
