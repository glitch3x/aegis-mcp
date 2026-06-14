import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { apiKeyId } = await req.json();

    if (!apiKeyId) {
      return NextResponse.json({ error: "Missing apiKeyId" }, { status: 400 });
    }

    // Simulate Agent connecting to Splunk MCP server and processing data
    await new Promise((resolve) => setTimeout(resolve, 2500));

    // Simulated Agent Execution Trace
    const executionTrace = [
      "Agent: Initializing MCP Connection to SplunkServer...",
      "Agent: Calling tool `generate_spl` with params: { intent: 'Find all queries using API key over last 24h' }",
      "MCP: Returning SPL `index=api_logs key_id=\"${apiKeyId}\" | timechart count by endpoint`",
      "Agent: Calling tool `run_splunk_query` with generated SPL.",
      "MCP: Returning 142 historical events.",
      "Agent: Analyzing access patterns... Anomalous activity detected.",
      "Agent: Generating Blast Radius Report."
    ];

    // Simulated Blast Radius Report
    const report = {
      apiKeyId,
      timeframe: "Last 24 Hours",
      status: "CRITICAL",
      totalEvents: 142,
      impactedSystems: ["CustomerDB", "BillingAPI", "UserProfiles"],
      dataLeaked: [
        { type: "PII", count: 45, confidence: "High" },
        { type: "Financial", count: 12, confidence: "Medium" },
      ],
      recommendation: "Immediately revoke key and rotate credentials for associated service account 'sa-analytics-prod'.",
      splQueryUsed: `index=api_logs key_id="${apiKeyId}" earliest=-24h | stats count values(endpoint) as systems_accessed values(data_classification) as leaked_data by user_id`
    };

    return NextResponse.json({
      success: true,
      executionTrace,
      report
    });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to run MCP audit." },
      { status: 500 }
    );
  }
}
