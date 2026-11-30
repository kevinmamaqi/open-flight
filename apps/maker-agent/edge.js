import { createMcpHandler } from "@modelcontextprotocol/server";
import { makerServer } from "./server.js";
import { makerApi, apiPath } from "./operations.js";
import { artifact } from "./maker.js";

export async function onRequest({ request, env = {} }) {
  const url = new URL(request.url);
  if (url.pathname.startsWith(apiPath)) return makerApi(request);
  if (url.pathname.startsWith("/make/v1/")) {
    if (!["GET", "HEAD"].includes(request.method))
      return new Response(null, {
        status: 405,
        headers: { Allow: "GET, HEAD" },
      });
    const reply = artifact(request);
    return request.method === "HEAD" ? new Response(null, reply) : reply;
  }
  if (url.pathname !== "/mcp") return new Response(null, { status: 404 });
  const origin = request.headers.get("Origin");
  if (
    origin &&
    ![url.origin, "https://chatgpt.com", "https://claude.ai"].includes(origin)
  )
    return new Response(null, { status: 403 });
  const feedback =
    env.MAKER_FEEDBACK === "on" && env.MAKER_DB
      ? async ({ family, outcome }) => {
          const day = new Date().toISOString().slice(0, 10);
          await env.MAKER_DB.prepare(
            "INSERT INTO maker_outcomes (day,family,outcome,count) VALUES (?,?,?,1) ON CONFLICT(day,family,outcome) DO UPDATE SET count=count+1",
          )
            .bind(day, family, outcome)
            .run();
          return { counted: true, family, outcome, day };
        }
      : undefined;
  const handler = createMcpHandler(() => makerServer(url.origin, feedback), {
    legacy: "stateless",
    maxRequestBodySize: 16384,
    maxSubscriptions: 0,
  });
  return handler.fetch(request);
}
