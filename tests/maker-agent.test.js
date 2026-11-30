import test from "node:test";
import assert from "node:assert/strict";
import {
  Client,
  StreamableHTTPClientTransport,
} from "@modelcontextprotocol/client";
import { onRequest } from "../apps/maker-agent/edge.js";
import { models } from "../apps/maker-agent/catalog.js";
import {
  makeKit,
  foldStep,
  artifact,
  compareFlights,
} from "../apps/maker-agent/maker.js";

const base = "https://openflight.design";
test("Every supported model returns its language, usable printable and last step for both papers", async () => {
  let count = 0;
  for (const model of models)
    for (const language of ["en", "es", "ru"])
      for (const paper of ["A4", "US_LETTER"]) {
        const args = { model: model.id, language, paper };
        if (model.id === "A5" && paper === "US_LETTER") args.edge = "cut";
        const kit = makeKit(args, base);
        assert.equal(kit.credit, model.credit[language]);
        assert.equal(kit.evidence, model.evidence[language]);
        const last = foldStep(
          { recipe: kit.recipe, step: kit.step_count },
          base,
        );
        assert.ok(last.action);
        if (kit.files.pdf)
          assert.equal(kit.files.pdf, model.printable[paper][language]);
        else {
          const sheet = await artifact(
            new Request(kit.files["sheet.svg"]),
          ).text();
          assert.ok(
            sheet.includes(
              paper === "A4"
                ? 'width="210mm" height="297mm"'
                : 'width="215.9mm" height="279.4mm"',
            ),
          );
          assert.equal(artifact(new Request(last.diagram)).status, 200);
        }
        count++;
      }
  assert.equal(count, 84);
});
test("Changing color changes the sheet and specimen with the same fold; changed geometry updates instructions and guide", async () => {
  const a = makeKit({ model: "A4" }, base);
  const b = makeKit(
    { ...a.recipe, palette: ["#181234", "#ff3311", "#238a90"] },
    base,
  );
  const c = makeKit({ ...b.recipe, keel_mm: 24 }, base);
  const file = async (k, f) => await artifact(new Request(k.files[f])).text();
  assert.match(await file(b, "sheet.svg"), /#181234/i);
  assert.match(await file(b, "preview.svg"), /#181234/i);
  assert.notEqual(await file(a, "sheet.svg"), await file(b, "sheet.svg"));
  assert.equal(a.first_step.action, b.first_step.action);
  assert.match(await file(b, "guide.html"), /#181234/i);
  assert.notEqual(await file(b, "guide.html"), await file(c, "guide.html"));
  assert.deepEqual(makeKit(c.recipe, base), c);
  assert.throws(() => makeKit({ model: "B1", keel_mm: 18 }, base));
  assert.throws(() =>
    makeKit({ model: "A5", paper: "US_LETTER", edge: "whole" }, base),
  );
  assert.throws(() =>
    makeKit({ ...a.recipe, revision: "0000000000000000" }, base),
  );
  assert.throws(() => makeKit({ model: "A4", photo_url: "private" }, base));
  assert.equal(
    artifact(new Request(b.files["sheet.svg"] + "&model=A2")).status,
    400,
  );
  assert.equal(
    artifact(
      new Request(b.files["sheet.svg"].replace("sheet.svg", "fold-99.svg")),
    ).status,
    404,
  );
});
test("Unmeasured failures and measured zeros stay visible in comparisons", () => {
  const a = { recipe: { model: "A4" }, attempts: [null, 0, 2, 4] },
    b = { recipe: { model: "A4", keel_mm: 24 }, attempts: [null, null] };
  const result = compareFlights({ unit: "m", a, b });
  assert.deepEqual(result.a.attempts, a.attempts);
  assert.deepEqual(result.changed_fields, ["keel_mm"]);
  assert.equal(result.a.median, 2);
  assert.equal(result.b.unmeasured_failures, 2);
  assert.equal(result.difference_b_minus_a, null);
});
for (const protocol of ["2025-11-25", "2026-07-28"])
  test(
    "Independent MCP client and plain HTTP agree under " + protocol,
    async () => {
      const client = new Client(
        { name: "maker-test", version: "1" },
        {
          versionNegotiation: {
            mode: protocol === "2025-11-25" ? "legacy" : { pin: protocol },
          },
        },
      );
      const transport = new StreamableHTTPClientTransport(
        new URL("/mcp", base),
        {
          fetch: (url, init) => onRequest({ request: new Request(url, init) }),
        },
      );
      try {
        await client.connect(transport);
        const names = (await client.listTools()).tools
          .map((t) => t.name)
          .sort();
        assert.deepEqual(names, [
          "compare_flights",
          "find_models",
          "get_fold",
          "make_flyer",
        ]);
        const args = {
          model: "A4",
          paper: "US_LETTER",
          language: "es",
          palette: ["#001122", "#c49950", "#6abbbc"],
        };
        const result = await client.callTool({
          name: "make_flyer",
          arguments: args,
        });
        const direct = await onRequest({
          request: new Request(base + "/api/maker/v1/make_flyer", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(args),
          }),
        });
        assert.deepEqual(
          JSON.parse(result.content[0].text),
          await direct.json(),
        );
        const wrong = await client.callTool({
          name: "make_flyer",
          arguments: { model: "F2", url: "private" },
        });
        assert.ok(wrong.isError);
      } finally {
        await client.close();
      }
    },
  );
test("Feedback is off by default; an explicitly enabled binding stores only aggregate dimensions", async () => {
  let values, sql;
  const env = {
    MAKER_FEEDBACK: "on",
    MAKER_DB: {
      prepare(statement) {
        sql = statement;
        return {
          bind(...args) {
            values = args;
            return { async run() {} };
          },
        };
      },
    },
  };
  const client = new Client({ name: "maker-test", version: "1" });
  try {
    await client.connect(
      new StreamableHTTPClientTransport(new URL("/mcp", base), {
        fetch: (url, init) =>
          onRequest({ request: new Request(url, init), env }),
      }),
    );
    const args = { family: "airplane", outcome: "fold_unclear" };
    assert.ok(
      (await client.callTool({ name: "share_outcome", arguments: args }))
        .isError,
    );
    assert.equal(values, undefined);
    await client.callTool({
      name: "share_outcome",
      arguments: { ...args, consent: true },
    });
    assert.match(sql, /ON CONFLICT/);
    assert.deepEqual(values, [
      new Date().toISOString().slice(0, 10),
      "airplane",
      "fold_unclear",
    ]);
  } finally {
    await client.close();
  }
});
