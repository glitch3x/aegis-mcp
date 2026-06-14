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
