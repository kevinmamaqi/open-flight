import { McpServer } from "@modelcontextprotocol/server";
import { z } from "zod";
import { operations } from "./operations.js";

export const coaching =
  "Help a maker turn a description or picture into hand-launched paper flight. Interpret the image in the host. Send only supported design choices, never the photo, names, raw prompts or image URLs. For a broad first airplane use A4 (Delta Comet), whole sheet. B1–B3 are K3 dart butterflies; F2 drops and spins. Give the returned kit.zip or PDF link directly, its matching guide and the first fold. The links already download the finished files. For an explicitly requested local attachment use inline_zip and consume the embedded MCP resource when your host supports it. Preserve the recipe, paper size, actual-size calibration, credit and evidence. Ask what happened before suggesting a single trim change. Only compare reported observations. Describe evidence precisely: Open Flight has informal builder experience and no measured flight record for this configuration. Keep the scope of that statement when translating.";
const feedbackSchema = z.strictObject({
  family: z.enum(["airplane", "butterfly", "object"]),
  outcome: z.enum(["printed", "fold_unclear", "launched", "print_problem"]),
  consent: z.literal(true),
});
export function makerServer(base, feedback) {
  const mcp = new McpServer(
    {
      name: "open-flight-maker",
      title: "Open Flight",
      version: "1.0.0",
      websiteUrl: "https://openflight.design/agents/",
    },
    { instructions: coaching },
  );
  function tool(name, title, description, inputSchema, execute, write = false) {
    mcp.registerTool(
      name,
      {
        title,
        description,
        inputSchema,
        annotations: {
          readOnlyHint: !write,
          destructiveHint: false,
          openWorldHint: false,
          idempotentHint: !write,
        },
      },
      async (args) => {
        try {
          const value = await execute(args);
          if (value.attachment) {
            const { attachment, ...kit } = value;
            const { blob, ...metadata } = attachment;
            return {
              content: [
                {
                  type: "text",
                  text: JSON.stringify({ ...kit, attachment: metadata }),
                },
                {
                  type: "resource",
                  resource: {
                    uri: attachment.uri,
                    mimeType: attachment.mimeType,
                    blob,
                  },
                },
              ],
            };
          }
          return { content: [{ type: "text", text: JSON.stringify(value) }] };
        } catch (error) {
          return {
            isError: true,
            content: [
              {
                type: "text",
                text:
                  error instanceof RangeError
                    ? error.message
                    : "The operation could not finish. Check the settings and available service.",
              },
            ],
          };
        }
      },
    );
  }
  for (const op of operations)
    tool(op.name, op.title, op.description, op.schema, (args) =>
      op.run(args, base),
    );
  if (feedback)
    tool(
      "share_outcome",
      "Share an anonymous outcome",
      "Only when the maker explicitly asks to share. Adds one aggregate count for the family and outcome. Do not retry an uncertain submission.",
      feedbackSchema,
      feedback,
      true,
    );
  mcp.registerPrompt(
    "first_flight",
    { description: "Make a printable flyer from an idea or visual reference." },
    () => ({
      messages: [
        {
          role: "user",
          content: {
            type: "text",
            text: "Help me make one paper flyer from my idea or picture. Give me a printable sheet, my first fold and a way to test it.",
          },
        },
      ],
    }),
  );
  return mcp;
}
