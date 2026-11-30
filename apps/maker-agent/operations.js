import { z } from "zod";
import {
  makeKit,
  recipeSchema,
  foldStep,
  stepSchema,
  findModels,
  findSchema,
  compareFlights,
  compareSchema,
} from "./maker.js";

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
      "Generate an exact kit from the model ID, paper and language. Airplanes also accept shape adjustments and three ink colors. Returns print links, recipe, first fold and launch. Preserve the evidence wording: informal builds exist, and this configuration has no recorded flight test.",
    schema: recipeSchema,
    run: makeKit,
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
    return Response.json(operation.run(args, url.origin), {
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
