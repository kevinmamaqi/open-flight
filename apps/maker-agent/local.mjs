// Source distribution. Bun supplies the optional loopback preview server.
import { serveStdio } from "@modelcontextprotocol/server/stdio";
import { makerServer } from "./server.js";
import { onRequest } from "./edge.js";
import { parseArgs } from "node:util";
import { existsSync } from "node:fs";
import { join, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const { values } = parseArgs({
  options: {
    http: { type: "boolean" },
    port: { type: "string", default: "8791" },
  },
});
if (values.http) {
  const root = fileURLToPath(new URL("../../", import.meta.url));
  const site = existsSync(join(root, "dist/site/index.html"))
    ? join(root, "dist/site")
    : join(root, "docs");
  Bun.serve({
    hostname: "127.0.0.1",
    port: Number(values.port),
    async fetch(request) {
      const url = new URL(request.url);
      if (
        url.pathname === "/mcp" ||
        url.pathname.startsWith("/make/v1/") ||
        url.pathname.startsWith("/api/maker/v1/")
      )
        return onRequest({ request });
      let path = resolve(site, "." + decodeURIComponent(url.pathname));
      if (url.pathname.endsWith("/")) path = join(path, "index.html");
      if (!path.startsWith(site + sep) || !(await Bun.file(path).exists()))
        return new Response(null, { status: 404 });
      return new Response(Bun.file(path));
    },
  });
  console.error(
    "Open Flight listening at http://127.0.0.1:" + values.port + "/mcp",
  );
} else {
  serveStdio(() => makerServer("https://openflight.design"), {
    legacy: "serve",
  });
}
