import { TelemetryContext } from "../telemetry/mock-data";

export interface ReasoningStep {
  id: string;
  domain: "Network" | "Application" | "Infrastructure" | "Platform";
  description: string;
  confidence: number;
}

export interface ExecutiveBrief {
  summary: string;
  lateralMovements: string[];
  nextLogicalAction: string;
  reasoningPath: ReasoningStep[];
  severity: "CRITICAL" | "HIGH" | "MEDIUM" | "LOW";
}

export async function analyzeTelemetry(context: TelemetryContext): Promise<ExecutiveBrief> {
  // Simulate LLM reasoning delay
  await new Promise(resolve => setTimeout(resolve, 1500));

  // In a real application, we would stringify the context and send it to an LLM.
  // Here, we simulate the LLM's structured output based on the mock data.
  
  // Extracting details from context to "reason" about them:
  const hasWafBlock = context.logs.some(log => log.attributes.some(attr => attr.value.stringValue?.includes("waf_rule")));
  const hasTokenManipulation = context.logs.some(log => log.attributes.some(attr => attr.value.stringValue === "token_manipulation_attempt"));
  const internalAccessAttempt = context.spans.some(span => span.attributes.some(attr => attr.value.stringValue === "internal-data-service"));

  const reasoningPath: ReasoningStep[] = [];
  
  if (hasTokenManipulation) {
    reasoningPath.push({
      id: "step-1",
      domain: "Application",
      description: "Detected malformed JWT structure attempting to bypass claim validation.",
      confidence: 0.95
    });
  }

  if (hasWafBlock) {
    reasoningPath.push({
      id: "step-2",
      domain: "Platform",
      description: "WAF triggered on credential stuffing patterns associated with incoming IP.",
      confidence: 0.88
    });
  }

  if (internalAccessAttempt) {
    reasoningPath.push({
      id: "step-3",
      domain: "Network",
      description: "Correlated API abuse with unauthorized trace span targeting 'internal-data-service'.",
      confidence: 0.92
    });
  }

  const lateralMovements = internalAccessAttempt 
    ? ["Attacker pivoted from public Auth Gateway to internal-data-service using forged claims."]
    : ["No explicit lateral movement detected yet."];

  return {
    summary: "High-confidence API abuse detected involving token manipulation and subsequent lateral movement attempts towards internal data services.",
    lateralMovements,
    nextLogicalAction: "Isolate affected user sessions ('usr_9428j') and initiate emergency key rotation for JWT signing service.",
    reasoningPath,
    severity: "CRITICAL"
  };
}
