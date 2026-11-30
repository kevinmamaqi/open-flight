import { z } from "zod";
import {
  makeKit,
  artifact,
  recipeSchema,
  foldStep,
  stepSchema,
  findModels,
  findSchema,
  compareFlights,
  compareSchema,
} from "./maker.js";

const deliverySchema = recipeSchema.extend({
  delivery: z
    .enum(["links", "inline_zip"])
    .default("links")
    .describe(
      "Use links for ordinary downloads. Request inline_zip only to receive an airplane ZIP as bytes in this tool call.",
    ),
});

async function deliverKit({ delivery, ...args }, base) {
  const kit = makeKit(args, base);
  if (delivery !== "inline_zip") return kit;
  const uri = kit.files["kit.zip"];
  if (!uri)
    throw new RangeError(
      "Inline ZIP delivery is available for the eight airplanes. Use the PDF link for this activity.",
    );
  const response = artifact(new Request(uri));
  if (!response.ok) throw Error("Kit render failed.");
  const bytes = new Uint8Array(await response.arrayBuffer());
  let binary = "";
  for (let offset = 0; offset < bytes.length; offset += 8192)
    binary += String.fromCharCode(...bytes.subarray(offset, offset + 8192));
  const digest = new Uint8Array(await crypto.subtle.digest("SHA-256", bytes));
  const sha256 = Array.from(digest, (n) =>
    n.toString(16).padStart(2, "0"),
  ).join("");
  return {
    ...kit,
    attachment: {
      uri,
      mimeType: "application/zip",
      filename:
        "open-flight-" +
        kit.recipe.model +
        "-" +
        kit.recipe.paper +
        "-" +
        kit.recipe.language +
        ".zip",
      byteLength: bytes.length,
      sha256,
      blob: btoa(binary),
    },
  };
}

export const operations = [
  {
    name: "find_models",
    title: "Choose a paper flyer",
    description:
      "List buildable designs with materials, fold counts and adjustable dimensions. Match the request in the host.",
    schema: findSchema,
    run: findModels,
  },
  {
    name: "make_flyer",
    title: "Make a printable flyer",
    description:
      "Generate an exact kit from the model ID, paper and language. Airplanes also accept shape adjustments and three ink colors. Return the kit.zip and print links directly to the maker. They are ready to open. For an explicitly requested attachment use delivery=inline_zip. Preserve the evidence wording: informal builds exist, and this configuration has no recorded flight test.",
    schema: deliverySchema,
    run: deliverKit,
  },
  {
    name: "get_fold",
    title: "Show one fold",
    description:
      "Use the recipe returned by make_flyer and a one-based step number. Return the exact instruction and illustrated guide.",
    schema: stepSchema,
    run: foldStep,
  },
  {
    name: "compare_flights",
    title: "Compare two sets of launches",
    description:
      "Compare two maker-reported series in metres or seconds. Use null for unmeasured failed launches. Returns both records and medians without saving them.",
    schema: compareSchema,
    run: compareFlights,
  },
];
export const apiPath = "/api/maker/v1/";
export async function makerApi(request) {
  const url = new URL(request.url),
    name = url.pathname.slice(apiPath.length);
  if (name === "openapi.json" && request.method === "GET") {
    return Response.json({
      openapi: "3.1.0",
      info: { title: "Open Flight maker", version: "1.0.0" },
      servers: [{ url: url.origin }],
      paths: Object.fromEntries(
        operations.map((o) => [
          apiPath + o.name,
          {
            post: {
              operationId: o.name,
              summary: o.title,
              description: o.description,
              requestBody: {
                required: true,
                content: {
                  "application/json": {
                    schema: z.toJSONSchema(o.schema, { io: "input" }),
                  },
                },
              },
              responses: {
                200: {
                  description:
                    "The requested design, fold, catalog or comparison as JSON.",
                },
                400: { description: "Invalid design settings." },
              },
            },
          },
        ]),
      ),
    });
  }
  const operation = operations.find((o) => o.name === name);
  if (!operation) return new Response(null, { status: 404 });
  if (request.method !== "POST")
    return new Response(null, { status: 405, headers: { Allow: "POST" } });
  if (request.headers.get("Content-Type")?.split(";")[0] !== "application/json")
    return new Response(null, { status: 415 });
  const reader = request.body?.getReader();
  if (!reader) return new Response(null, { status: 400 });
  let length = 0;
  const decoder = new TextDecoder(),
    chunks = [];
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      length += value.byteLength;
      if (length > 16384) {
        await reader.cancel();
        return new Response(null, { status: 413 });
      }
      chunks.push(decoder.decode(value, { stream: true }));
    }
    chunks.push(decoder.decode());
    const args = operation.schema.parse(JSON.parse(chunks.join("")));
    return Response.json(await operation.run(args, url.origin), {
      headers: { "Cache-Control": "no-store" },
    });
  } catch (error) {
    return Response.json(
      {
        error:
          error instanceof RangeError
            ? error.message
            : "Invalid request. Check the documented fields and allowed values.",
      },
      { status: 400 },
    );
  } finally {
    reader.releaseLock();
  }
}
