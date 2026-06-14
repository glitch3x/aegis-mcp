import { z } from "zod";

export const InferredSchemaSchema = z.object({
  fields: z.array(z.object({
    name: z.string(),
    type: z.enum(["string", "number", "boolean", "object", "array"]),
    description: z.string(),
  }))
});

export const OTelTagsSchema = z.object({
  attributes: z.record(z.string(), z.string()),
});

export const SplunkQuerySchema = z.object({
  query: z.string(),
  explanation: z.string(),
});

export const OTelConfigSchema = z.object({
  yaml: z.string(),
});

export const CopilotResponseSchema = z.object({
  schema: InferredSchemaSchema,
  otelTags: OTelTagsSchema,
  splunk: SplunkQuerySchema,
  otelConfig: OTelConfigSchema,
});

export type CopilotResponse = z.infer<typeof CopilotResponseSchema>;
