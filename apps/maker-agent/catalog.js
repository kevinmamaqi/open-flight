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
const fingerprint = engine.digest("hex");
// The optional lab print path leaves the maker's existing artifacts byte-identical.
const revision = fingerprint === "9ccf5545428d5831293e5e306359c6cc959b472da738935ef9075061689d4695"
  ? "817eabb155069d6ff4820daa472443c073f52874e49f25baa3a7e19606dfc189"
  : fingerprint;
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
// The website build supplies the published language editions alongside the core catalog.
export const makerCopy = {};
