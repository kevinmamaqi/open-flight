// Black-box acceptance. Reads the public interface only. Trial numbers are synthetic.
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { unzipSync, strFromU8 } from "fflate";
import {
  Client,
  StreamableHTTPClientTransport,
} from "@modelcontextprotocol/client";
const base = new URL(process.argv[2] ?? "http://127.0.0.1:8791");
for (const protocol of ["2025-11-25", "2026-07-28"]) {
  const client = new Client(
    { name: "open-flight-release-check", version: "1" },
    {
      versionNegotiation: {
        mode: protocol === "2025-11-25" ? "legacy" : { pin: protocol },
      },
    },
  );
  try {
    await client.connect(
      new StreamableHTTPClientTransport(new URL("/mcp", base)),
    );
    const names = (await client.listTools()).tools.map((t) => t.name).sort();
    assert.deepEqual(names, [
      "compare_flights",
      "find_models",
      "get_fold",
      "make_flyer",
    ]);
    const call = async (name, args) => {
      const result = await client.callTool({ name, arguments: args });
      assert.ok(!result.isError, JSON.stringify(result.content));
      return JSON.parse(result.content[0].text);
    };
    assert.equal((await call("find_models", {})).length, 14);
    const kit = await call("make_flyer", {
      model: "A4",
      language: "es",
      paper: "US_LETTER",
      palette: ["#17496a", "#ddaa42", "#67becf"],
    });
    const recipe = kit.recipe;
    const fold = await call("get_fold", { recipe, step: 2 });
    const comparison = await call("compare_flights", {
      unit: "m",
      a: { recipe, attempts: [0, 4, null] },
      b: { recipe: { ...recipe, keel_mm: 24 }, attempts: [2, 5, null] },
    });
    assert.equal(comparison.difference_b_minus_a, 1.5);
    const contents = {};
    for (const [name, url] of Object.entries({
      ...kit.files,
      diagram: fold.diagram,
    })) {
      const res = await fetch(url);
      assert.ok(res.ok, name + ": HTTP " + res.status);
      if (name === "kit.zip") {
        const files = unzipSync(new Uint8Array(await res.arrayBuffer()));
        assert.deepEqual(
          JSON.parse(strFromU8(files["recipe.json"])).recipe,
          recipe,
        );
        assert.ok(files["trials.csv"] && files["print.html"]);
      } else contents[name] = await res.text();
    }
    assert.match(contents["sheet.svg"], /width="215.9mm" height="279.4mm"/);
    assert.match(contents["sheet.svg"], /#ddaa42/i);
    assert.match(contents["preview.svg"], /#17496a/i);
    assert.deepEqual(JSON.parse(contents["recipe.json"]).recipe, recipe);
    assert.match(contents["guide.html"], /<html lang="es"/);
    assert.match(contents.diagram, /<svg/);
    const inline = await client.callTool({
      name: "make_flyer",
      arguments: { ...recipe, delivery: "inline_zip" },
    });
    const embedded = inline.content.find((part) => part.type === "resource");
    assert.equal(embedded.resource.mimeType, "application/zip");
    const blob = Buffer.from(embedded.resource.blob, "base64");
    const download = Buffer.from(
      await (await fetch(kit.files["kit.zip"])).arrayBuffer(),
    );
    assert.deepEqual(blob, download);
    const metadata = JSON.parse(inline.content[0].text).attachment;
    assert.equal(metadata.byteLength, blob.length);
    assert.equal(
      metadata.sha256,
      createHash("sha256").update(blob).digest("hex"),
    );
    const inlineApi = await fetch(new URL("/api/maker/v1/make_flyer", base), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...recipe, delivery: "inline_zip" }),
    });
    assert.equal(
      (await inlineApi.json()).attachment.blob,
      embedded.resource.blob,
    );
    const invalid = await client.callTool({
      name: "make_flyer",
      arguments: { model: "F2", palette: ["#000000", "#444444", "#cccccc"] },
    });
    assert.ok(invalid.isError);
    const api = await fetch(new URL("/api/maker/v1/make_flyer", base), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(recipe),
    });
    assert.deepEqual(await api.json(), kit);
    console.log(
      protocol +
        ": four tools, fourteen models, custom Letter sheet, guide, source, fold and comparison passed.",
    );
  } finally {
    await client.close();
  }
}
