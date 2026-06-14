# Aegis MCP

Aegis MCP is a fully autonomous cybersecurity execution layer designed to connect directly with the Splunk Model Context Protocol (MCP) server. Instead of just blocking data leaks locally, Aegis acts as a live, intelligent triage agent. 

When a Web Application Firewall (WAF) triggers a critical alert (e.g., an unauthorized API key extraction attempt), Aegis boots up its autonomous execution loop.

### Core Features

1. **Live Agentic Loop**: Upon receiving an alert trigger, Aegis automatically connects to your Splunk instance via MCP.
2. **Autonomous Triage**: The agent calls internal Splunk query tools (`generate_spl`, `run_splunk_query`) to instantly pull historical 24-hour trace logs.
3. **Blast Radius Reporting**: Aegis automatically synthesizes the raw logs into a highly structured "Blast Radius Report", detailing total anomalous events, compromised downstream systems, and the classification/confidence of leaked data (PII, Financial).
4. **Automated Remediation**: With a single click, Aegis can execute closed-loop remediation (e.g., calling an AWS IAM MCP tool to immediately revoke the compromised API key).

### Tech Stack

- **Framework**: Next.js 15+ (App Router)
- **Styling**: Tailwind CSS (Custom Dark Terminal IDE aesthetic)
- **Editor**: `@monaco-editor/react` for embedded SPL query viewing
- **Icons**: Lucide React

### Splunk Integration Configuration

Aegis features a **Hybrid Splunk Backend**. It contains real execution logic using the Splunk REST API (`/services/search/jobs`), but safely falls back to simulated data if no Splunk credentials are provided. This guarantees the UI functions flawlessly for testing and demos.

To connect Aegis to a real Splunk Enterprise or Splunk Cloud instance:
1. Rename `.env.example` to `.env`.
2. Provide your Splunk Host and Token:
   ```env
   SPLUNK_HOST=https://your-splunk-instance:8089
   SPLUNK_TOKEN=your_real_splunk_auth_token_here
   ```
3. When you run a simulation, the backend will automatically detect the credentials, bypass the mock, and execute the generated SPL directly against your live Splunk index.

### Getting Started

First, install the dependencies:

```bash
npm install
```

Then, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the execution desk. Navigate to the **Triage Desk** dashboard to trigger a live WAF alert simulation.

### Hackathon Submission
Built for the 2026 Agentic Ops Hackathon (Security Track).
