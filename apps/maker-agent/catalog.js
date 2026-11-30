// Evaluated once by the site build and embedded as data in the edge bundle.
import { createHash } from "node:crypto";
import { readFileSync, readdirSync } from "node:fs";
import { agentCatalog } from "../../scripts/build_agent_api.mjs";
import { workshopHome } from "../editor/assets/workshop-address.js";

const engine = createHash("sha256");
for (const directory of ["../editor/assets/planes/"]) {
  const folder = new URL(directory, import.meta.url);
  for (const name of readdirSync(folder)
    .filter((n) => n.endsWith(".js"))
    .sort())
    engine.update(readFileSync(new URL(name, folder)));
}
engine.update(readFileSync(new URL("./maker.js", import.meta.url)));
const revision = engine.digest("hex");
export const models = agentCatalog(workshopHome).details.map((d) => {
  const {
    id,
    slug,
    family,
    name,
    materials,
    steps,
    launch,
    trim,
    tryThis,
    evidence,
    credit,
    license,
    page,
    printable,
  } = d;
  const parameters =
    d.labDetails?.parameters.filter((p) => ["keel", "tips"].includes(p.name)) ??
    [];
  const model = {
    id,
    slug,
    family,
    name,
    materials,
    steps,
    launch,
    trim,
    tryThis,
    evidence,
    credit,
    license,
    page,
    printable,
    parameters,
  };
  return {
    ...model,
    revision: createHash("sha256")
      .update(revision)
      .update(JSON.stringify(model))
      .digest("hex")
      .slice(0, 16),
  };
});
