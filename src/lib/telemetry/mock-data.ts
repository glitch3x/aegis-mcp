export interface OTelLog {
  timeUnixNano: number;
  severityText: string;
  body: { stringValue: string };
  attributes: { key: string; value: { stringValue?: string; intValue?: number } }[];
}

export interface OTelSpan {
  traceId: string;
  spanId: string;
  name: string;
  startTimeUnixNano: number;
  endTimeUnixNano: number;
  attributes: { key: string; value: { stringValue?: string; intValue?: number } }[];
}

export interface OTelMetric {
  name: string;
  description: string;
  unit: string;
  dataPoints: { startTimeUnixNano: number; timeUnixNano: number; asInt: number }[];
}

export interface TelemetryContext {
  logs: OTelLog[];
  spans: OTelSpan[];
  metrics: OTelMetric[];
}

export function generateMockTelemetry(): TelemetryContext {
  const now = Date.now();
  const nanoMultiplier = 1_000_000;
  
  const currentUnixNano = now * nanoMultiplier;
  const traceId = "4bf92f3577b34da6a3ce929d0e0e4736";

  return {
    logs: [
      {
        timeUnixNano: currentUnixNano - (5000 * nanoMultiplier),
        severityText: "INFO",
        body: { stringValue: "User authentication successful." },
        attributes: [
          { key: "user.id", value: { stringValue: "usr_9428j" } },
          { key: "http.client_ip", value: { stringValue: "192.168.1.42" } }
        ]
      },
      {
        timeUnixNano: currentUnixNano - (2000 * nanoMultiplier),
        severityText: "WARN",
        body: { stringValue: "Unexpected token format detected in API request." },
        attributes: [
          { key: "user.id", value: { stringValue: "usr_9428j" } },
          { key: "http.target", value: { stringValue: "/api/v1/secure-data" } },
          { key: "event.name", value: { stringValue: "token_manipulation_attempt" } }
        ]
      },
      {
        timeUnixNano: currentUnixNano,
        severityText: "ERROR",
        body: { stringValue: "Unauthorized access attempt blocked by WAF." },
        attributes: [
          { key: "user.id", value: { stringValue: "usr_9428j" } },
          { key: "rule.id", value: { stringValue: "waf_rule_4091" } },
          { key: "threat.category", value: { stringValue: "credential_stuffing" } }
        ]
      }
    ],
    spans: [
      {
        traceId,
        spanId: "00f067aa0ba902b7",
        name: "HTTP GET /api/v1/auth",
        startTimeUnixNano: currentUnixNano - (5500 * nanoMultiplier),
        endTimeUnixNano: currentUnixNano - (5000 * nanoMultiplier),
        attributes: [
          { key: "http.method", value: { stringValue: "GET" } },
          { key: "http.status_code", value: { intValue: 200 } }
        ]
      },
      {
        traceId,
        spanId: "a1c2d3e4f5a6b7c8",
        name: "HTTP POST /api/v1/secure-data",
        startTimeUnixNano: currentUnixNano - (2500 * nanoMultiplier),
        endTimeUnixNano: currentUnixNano - (2000 * nanoMultiplier),
        attributes: [
          { key: "http.method", value: { stringValue: "POST" } },
          { key: "http.status_code", value: { intValue: 403 } },
          { key: "peer.service", value: { stringValue: "internal-data-service" } }
        ]
      }
    ],
    metrics: [
      {
        name: "auth.failure.count",
        description: "Number of authentication failures",
        unit: "1",
        dataPoints: [
          {
            startTimeUnixNano: currentUnixNano - (60000 * nanoMultiplier),
            timeUnixNano: currentUnixNano,
            asInt: 45
          }
        ]
      },
      {
        name: "api.request.anomaly_score",
        description: "Anomaly score for API requests based on ML model",
        unit: "score",
        dataPoints: [
          {
            startTimeUnixNano: currentUnixNano - (10000 * nanoMultiplier),
            timeUnixNano: currentUnixNano,
            asInt: 92
          }
        ]
      }
    ]
  };
}
