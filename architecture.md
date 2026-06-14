# Aegis MCP - Architecture Diagram

This diagram outlines the data flow, AI agent integration, and Splunk interactions within the Aegis MCP Execution Layer.

```mermaid
sequenceDiagram
    participant Proxy as Enterprise WAF / Proxy
    participant AegisUI as Aegis MCP Triage Desk (Next.js)
    participant NodeBackend as Aegis Backend API (/api/mcp-audit)
    participant LLMAgent as Autonomous AI Agent
    participant SplunkMCP as Splunk MCP Server
    participant SplunkCore as Splunk Enterprise Core
    participant AWS as AWS IAM MCP (Remediation)

    Proxy-->>AegisUI: 1. Trigger WAF Alert (Data Leak Blocked)
    AegisUI->>NodeBackend: 2. POST /api/mcp-audit { apiKeyId: "AK-778X9" }
    
    rect rgb(15, 23, 42)
    Note over NodeBackend,SplunkMCP: Autonomous Agentic Loop
    NodeBackend->>LLMAgent: 3. Init Triage Task
    LLMAgent->>SplunkMCP: 4. Request Tool: generate_spl
    SplunkMCP-->>LLMAgent: 5. Return Optimized SPL Query
    LLMAgent->>SplunkMCP: 6. Request Tool: run_splunk_query(SPL)
    SplunkMCP->>SplunkCore: 7. Execute Query on 24h Index
    SplunkCore-->>SplunkMCP: 8. Return 142 Event Results
    SplunkMCP-->>LLMAgent: 9. Return JSON Event Data
    LLMAgent->>NodeBackend: 10. Synthesize Blast Radius Report
    end
    
    NodeBackend-->>AegisUI: 11. Stream Execution Logs & Render Report
    
    AegisUI->>NodeBackend: 12. User Approves: Execute Remediation
    NodeBackend->>LLMAgent: 13. Init Remediation Task
    LLMAgent->>AWS: 14. Request Tool: revoke_iam_key(AK-778X9)
    AWS-->>LLMAgent: 15. Success (Key Revoked)
    LLMAgent-->>AegisUI: 16. Incident Marked RESOLVED
```

### Flow Description

1. **Trigger**: An external WAF blocks a data leak attempt and extracts a compromised identity (e.g., an API Key). The Aegis UI detects this trigger.
2. **AI Agent Invocation**: The Next.js backend spins up the autonomous AI Agent, passing it the target identity.
3. **Splunk Interaction (via MCP)**: 
   - The Agent connects to the **Splunk MCP Server**.
   - It autonomously decides to call the `generate_spl` tool to formulate a query tailored to the specific leak.
   - It then uses the `run_splunk_query` tool to execute that SPL against Splunk Core to pull the last 24 hours of traces for that specific identity.
4. **Synthesis & Reporting**: The Agent analyzes the raw JSON events returned by Splunk, formats them into a structured "Blast Radius Report", and streams the output to the UI.
5. **Remediation**: Upon human approval, the Agent connects to a secondary MCP (AWS IAM) to automatically revoke the compromised credentials.
