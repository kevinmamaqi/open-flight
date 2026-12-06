import { mkdirSync, writeFileSync, cpSync, readFileSync } from "node:fs";
import { zipSync } from "fflate";
import { makeKit, artifact } from "../apps/maker-agent/maker.js";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { createHash } from "node:crypto";
import { models } from "../apps/maker-agent/catalog.js";
const root = fileURLToPath(new URL("../", import.meta.url));

export async function buildMaker(out) {
  const index = JSON.parse(readFileSync(join(out, 'api/v1/index.json'), 'utf8'));
  const makerCopy = Object.fromEntries(index.languages.slice(3).map((tag) => {
    const root = join(out, 'assets/copy');
    const copy = JSON.parse(readFileSync(join(root, 'lab-print', tag + '.json'), 'utf8'));
    const web = JSON.parse(readFileSync(join(root, 'web', tag + '.json'), 'utf8'));
    const layout = [
      'Print or save PDF',
      'Print or save as PDF using your browser. For double-sided printing, flip on the long edge. Print at actual size (100%). Measure the 50 mm scale before folding.',
    ];
    for (const key of layout) {
      if (!web[key]) throw Error(`Missing maker print copy (${tag}): ${key}`);
      copy[key] = web[key];
    }
    return [tag, copy];
  }));
  const runtimeModels = models.map((model) => {
    const localized = JSON.parse(readFileSync(join(out, 'api/v1/models', model.slug + '.json'), 'utf8'));
    const copy = Object.fromEntries(['name', 'materials', 'steps', 'launch', 'trim', 'tryThis', 'evidence', 'credit', 'page', 'printable']
      .map((key) => [key, localized[key]]));
    const localizedRevisions = Object.fromEntries(Object.entries(makerCopy).map(([tag, strings]) => [tag,
      createHash('sha256').update(model.revision).update(tag).update(JSON.stringify([copy, strings])).digest('hex').slice(0, 16),
    ]));
    return { ...model, ...copy, localizedRevisions };
  });
  // The published Pages root is docs/. Bundle a web-standard handler with the
  // catalog folded in so the release needs no filesystem or dependency install.
  const result = await Bun.build({
    entrypoints: [join(root, "apps/maker-agent/edge.js")],
    target: "browser",
    conditions: ["workerd", "browser"],
    format: "esm",
    minify: true,
    plugins: [
      {
        name: "public-maker-catalog",
        setup(build) {
          build.onLoad({ filter: /apps\/maker-agent\/catalog\.js$/ }, () => ({
            contents: "export const models=" + JSON.stringify(runtimeModels) + ";export const makerCopy=" + JSON.stringify(makerCopy),
            loader: "js",
          }));
        },
      },
    ],
  });
  if (!result.success) throw new Error(result.logs.map(String).join("\n"));
  // This file is used by the functions only. Store it beside them, outside the static site paths on the hosted deploy.
  const runtime = join(out, "functions/_maker-runtime");
  mkdirSync(runtime, { recursive: true });
  writeFileSync(join(runtime, "handler.js"), await result.outputs[0].text());
  mkdirSync(join(out, "functions/make/v1"), { recursive: true });
  writeFileSync(
    join(out, "functions/mcp.js"),
    "export { onRequest } from './_maker-runtime/handler.js'\n",
  );
  writeFileSync(
    join(out, "functions/make/v1/[file].js"),
    "export { onRequest } from '../../_maker-runtime/handler.js'\n",
  );
  mkdirSync(join(out, "functions/api/maker/v1"), { recursive: true });
  writeFileSync(
    join(out, "functions/api/maker/v1/[operation].js"),
    "export { onRequest } from '../../../_maker-runtime/handler.js'\n",
  );
}

export async function buildMakerSamples(out) {
  mkdirSync(join(out, "agents"), { recursive: true });
  cpSync(join(root, "guides/maker-index.html"), join(out, "agents/index.html"));
  const plugin = join(root, "agent-plugin");
  const files = [
    "plugin.json",
    "mcp.json",
    "skills/open-flight-maker/SKILL.md",
    "skills/open-flight-maker/references/visual-briefs.md",
    "skills/open-flight-trials/SKILL.md",
  ];
  const entries = Object.fromEntries(
    files.map((name) => [name, readFileSync(join(plugin, name))]),
  );
  writeFileSync(
    join(out, "agents/open-flight-plugin.zip"),
    zipSync(entries, { level: 6, mtime: new Date(2000, 0, 1) }),
  );
  const example = makeKit(
    {
      model: "A4",
      language: "en",
      paper: "US_LETTER",
      palette: ["#17385d", "#c6973e", "#70acc1"],
    },
    "https://openflight.design",
  );
  mkdirSync(join(out, "agents/example"), { recursive: true });
  for (const [name, url] of Object.entries(example.files)) {
    const response = artifact(new Request(url));
    if (!response.ok) throw Error("Example render failed: " + name);
    writeFileSync(
      join(out, "agents/example", name),
      new Uint8Array(await response.arrayBuffer()),
    );
  }
}
