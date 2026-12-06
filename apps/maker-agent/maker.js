import { z } from "zod";
import { zipSync, strToU8 } from "fflate";
import { models, makerCopy } from "./catalog.js";
import { makePlane } from "../editor/assets/planes/core.js";
import { labPrintTranslation, localizePlanePrint } from "../editor/assets/lab-print.js";
import {
  planeSvg,
  planeBackSvg,
  planeSpecimen,
  esc,
} from "../editor/assets/planes/drawing.js";
import { foldSvg, planeGuide } from "../editor/assets/planes/guide.js";

export const language = z.enum(["en", "es", "ru", ...Object.keys(makerCopy)]);
const paper = z.enum(["A4", "US_LETTER"]);
const modelId = z.enum(models.map((m) => m.id));
const palette = z.array(z.string().regex(/^#[0-9a-fA-F]{6}$/)).length(3);
export const recipeSchema = z.strictObject({
  model: modelId.describe(
    "A1–A8 airplane, B1–B3 butterfly, F1–F3 flying object. Use find_models for the catalog.",
  ),
  language: language.default("en"),
  paper: paper.default("A4"),
  edge: z.enum(["whole", "cut"]).optional(),
  keel_mm: z.number().int().min(1).max(50).optional(),
  winglet_mm: z.number().int().min(0).max(30).optional(),
  livery: z.enum(["heritage", "festival", "pencil", "airshow"]).optional(),
  palette: palette
    .optional()
    .describe(
      "Airplanes only. Three six-digit hex ink colors inferred by the host from a description or photo.",
    ),
  revision: z
    .string()
    .regex(/^[0-9a-f]{16}$/)
    .optional(),
});
export const findSchema = z.strictObject({
  family: z.enum(["airplane", "butterfly", "object"]).optional(),
  language: language.default("en"),
});
export function findModels({ family, language }) {
  return models
    .filter((m) => !family || m.family === family)
    .map((m) => ({
      model: m.id,
      name: m.name[language],
      family: m.family,
      materials: m.materials[language],
      steps: m.steps[language].length,
      ...(m.parameters.length
        ? {
            adjustable_mm: Object.fromEntries(
              m.parameters.map((p) => [p.name, [p.minimum, p.maximum]]),
            ),
          }
        : {}),
    }));
}

export function resolveRecipe(input) {
  const args = recipeSchema.parse(input);
  const model = models.find((m) => m.id === args.model);
  const revision = model.localizedRevisions?.[args.language] ?? model.revision;
  if (args.revision && args.revision !== revision)
    throw new RangeError(
      "This edition changed. Use your saved files or request a new kit without the old revision.",
    );
  const recipe = {
    model: model.id,
    revision,
    language: args.language,
    paper: args.paper,
  };
  const { edge, keel_mm, winglet_mm, livery, palette } = args;
  if (model.family !== "airplane") {
    if (
      [edge, keel_mm, winglet_mm, livery, palette].some((v) => v !== undefined)
    )
      throw new RangeError(
        "This activity uses its published sheet. Airplane adjustments apply to A1–A8.",
      );
    return { model, recipe };
  }
  const localization = Object.hasOwn(makerCopy, args.language)
    ? labPrintTranslation(args.language, makerCopy[args.language]) : undefined;
  const basePlan = makePlane(
    {
      model_id: model.slug,
      paper: args.paper,
      edge: edge ?? "whole",
      keel_mm,
      winglet_mm,
      livery,
    },
    localization ? 'en' : args.language,
  );
  const plan = localization ? localizePlanePrint(basePlan, localization) : basePlan;
  if (plan.trim_mm && plan.edge === "whole")
    throw new RangeError(
      "This model needs its original sheet ratio. Choose cut for this paper size, switch to A4 or choose another model for a whole sheet.",
    );
  Object.assign(recipe, {
    edge: plan.edge,
    keel_mm: plan.keel_mm,
    winglet_mm: plan.winglet_mm,
    livery: plan.livery,
  });
  if (palette) {
    plan.colors = palette.map((c) => c.toLowerCase());
    recipe.palette = plan.colors;
  }
  return { model, recipe, plan, localization };
}

function artifactUrl(base, recipe, file) {
  const url = new URL("/make/v1/" + file, base);
  for (const [key, value] of Object.entries(recipe))
    url.searchParams.set(key, Array.isArray(value) ? value.join(",") : value);
  return url.href;
}
const printText = {
  en: "Print at actual size (100%). Measure the 50 mm scale before folding.",
  es: "Imprime a tamaño real (100 %). Mide la escala de 50 mm antes de doblar.",
  ru: "Печатайте в масштабе 100 %. До складывания проверьте линейкой отрезок 50 мм.",
};
export function makeKit(input, base) {
  const { model, recipe, plan } = resolveRecipe(input);
  const lang = recipe.language;
  return {
    recipe,
    name: model.name[lang],
    materials:
      model.materials[lang] +
      (plan?.trim_mm && Object.hasOwn(makerCopy, lang)
        ? ' ' + makerCopy[lang]['Use scissors for the printed border.']
        : plan?.trim_mm
        ? {
            en: " Use scissors for the printed border.",
            es: " Usa tijeras para recortar el borde impreso.",
            ru: " Вырежьте ножницами по напечатанной рамке.",
          }[lang]
        : ""),
    files: plan
      ? Object.fromEntries(
          [
            "kit.zip",
            "print.html",
            "sheet.svg",
            "back.svg",
            "guide.html",
            "preview.svg",
            "recipe.json",
          ].map((f) => [f, artifactUrl(base, recipe, f)]),
        )
      : {
          pdf: model.printable[recipe.paper][lang],
          guide: model.page[lang],
          "recipe.json": artifactUrl(base, recipe, "recipe.json"),
        },
    print: Object.hasOwn(makerCopy, lang) ? makerCopy[lang][printText.en] : plan
      ? printText[lang]
      : {
          en: "Print the selected paper size at 100%.",
          es: "Imprime al 100 % en el tamaño elegido.",
          ru: "Выберите указанный формат и печатайте в масштабе 100 %.",
        }[lang],
    step_count: plan?.steps.length ?? model.steps[lang].length,
    first_step: foldStep({ recipe, step: 1 }, base),
    launch: model.launch[lang],
    trim: model.trim[lang],
    experiment: model.tryThis[lang],
    credit: model.credit[lang],
    license: model.license,
    evidence: model.evidence[lang],
  };
}

export const stepSchema = z.strictObject({
  recipe: recipeSchema,
  step: z.number().int().min(1).max(40),
});
export function foldStep({ recipe: input, step }, base) {
  const { model, recipe, plan } = resolveRecipe(input);
  const lang = recipe.language;
  const steps = plan?.steps ?? model.steps[lang];
  if (step > steps.length)
    throw new RangeError("Choose a step from 1 to " + steps.length + ".");
  const item = steps[step - 1];
  return plan
    ? {
        step,
        of: steps.length,
        title: item.title,
        action: item.instruction,
        diagram: artifactUrl(base, recipe, "fold-" + step + ".svg"),
      }
    : {
        ...item,
        of: steps.length,
        illustrated_guide: model.page[lang],
        pdf: model.printable[recipe.paper][lang],
      };
}

export function artifact(request) {
  const url = new URL(request.url);
  const file = url.pathname.slice("/make/v1/".length);
  if (
    !/^(kit\.zip|sheet\.svg|back\.svg|preview\.svg|fold-[1-9]\d?\.svg|guide\.html|print\.html|recipe\.json)$/.test(
      file,
    )
  )
    return new Response(null, { status: 404 });
  try {
    const args = Object.fromEntries(url.searchParams);
    if ([...url.searchParams].length !== Object.keys(args).length)
      throw Error("Duplicate recipe field.");
    for (const key of ["keel_mm", "winglet_mm"])
      if (key in args) {
        if (!/^\d{1,2}$/.test(args[key])) throw Error("Use whole millimetres.");
        args[key] = Number(args[key]);
      }
    if ("palette" in args) args.palette = args.palette.split(",");
    const { model, recipe, plan, localization } = resolveRecipe(args);
    if (file === "recipe.json")
      return Response.json({
        recipe,
        credit: model.credit[recipe.language],
        license: model.license,
        evidence: model.evidence[recipe.language],
      });
    if (!plan) return new Response(null, { status: 404 });
    if (file === "kit.zip") {
      const files = {
        "print.html": printPage(plan, recipe, localization),
        "sheet.svg": planeSvg(plan, localization),
        "back.svg": planeBackSvg(plan, localization),
        "guide.html": planeGuide(plan, localization),
        "preview.svg": planeSpecimen(plan),
        "recipe.json": JSON.stringify(
          {
            recipe,
            credit: model.credit[recipe.language],
            license: model.license,
            evidence: model.evidence[recipe.language],
            launch: model.launch[recipe.language],
            trim: model.trim[recipe.language],
          },
          null,
          2,
        ),
        "trials.csv":
          "recipe_revision,paper_stock,trim,location_conditions,release,variable,attempt,unit,measurement,outcome\r\n",
      };
      const entries = Object.fromEntries(
        Object.entries(files).map(([name, content]) => [
          name,
          strToU8(content),
        ]),
      );
      const zip = zipSync(entries, { level: 1, mtime: new Date(2000, 0, 1) });
      return new Response(zip, {
        headers: {
          "Content-Type": "application/zip",
          "Content-Disposition":
            'attachment; filename="open-flight-' +
            recipe.model +
            "-" +
            recipe.paper +
            "-" +
            recipe.language +
            '.zip"',
        },
      });
    }
    let body;
    if (file === "sheet.svg") body = planeSvg(plan, localization);
    else if (file === "back.svg") body = planeBackSvg(plan, localization);
    else if (file === "guide.html") body = planeGuide(plan, localization);
    else if (file === "preview.svg") body = planeSpecimen(plan);
    else if (file === "print.html") body = printPage(plan, recipe, localization);
    else {
      const step = plan.steps[Number(file.match(/\d+/)[0]) - 1];
      if (!step) return new Response(null, { status: 404 });
      body = foldSvg(plan, step, localization?.translate);
    }
    return new Response(body, {
      headers: {
        "Content-Type": file.endsWith("svg")
          ? "image/svg+xml; charset=utf-8"
          : "text/html; charset=utf-8",
        "X-Content-Type-Options": "nosniff",
        "Referrer-Policy": "no-referrer",
        "Content-Security-Policy":
          "default-src 'none'; style-src 'unsafe-inline'; script-src 'sha256-lzODH++CLLjlbG5O38PvF0enxjn85dBHXRx91TKqHvQ='; img-src data:; base-uri 'none'",
      },
    });
  } catch (error) {
    return new Response(
      error instanceof RangeError ? error.message : "Invalid sheet settings.",
      { status: 400 },
    );
  }
}
function printPage(plan, recipe, localization) {
  const { width_mm: w, height_mm: h } = plan.page;
  const instructions = {
    en: "Print or save as PDF using your browser. For double-sided printing, flip on the long edge.",
    es: "Imprime o guarda como PDF desde tu navegador. Para imprimir a doble cara, gira por el borde largo.",
    ru: "Распечатайте или сохраните в PDF через браузер. При двусторонней печати переворачивайте по длинному краю.",
  };
  const button = {
    en: "Print or save PDF",
    es: "Imprimir o guardar PDF",
    ru: "Печать или сохранение PDF",
  };
  const lang = recipe.language;
  const printLabel = localization ? esc(localization.translate(button.en)) : button[lang];
  const note = localization ? esc(localization.translate(instructions.en + ' ' + printText.en)) : instructions[lang] + ' ' + printText[lang];
  return (
    '<!doctype html><html lang="' +
    recipe.language +
    '"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>' +
    esc(plan.name) +
    "</title><style>@page{size:" +
    w +
    "mm " +
    h +
    "mm;margin:0}*{box-sizing:border-box}body{margin:0;background:#eee;font:16px system-ui}header{padding:1em;max-width:55em}section{background:white;width:min(100%," +
    w +
    "mm);margin:auto}section svg{display:block;width:100%;height:auto}@media print{header{display:none}body,section{background:white;margin:0}section{width:" +
    w +
    "mm;height:" +
    h +
    "mm;break-after:page}section:last-child{break-after:auto}}</style><header><h1>" +
    esc(plan.name) +
    '</h1><button id="print" type="button">' +
    printLabel +
    "</button><script>document.getElementById('print').addEventListener('click',()=>window.print())</script><p>" +
    note +
    "</p></header><section>" +
    planeSvg(plan, localization) +
    "</section><section>" +
    planeBackSvg(plan, localization) +
    "</section></html>"
  );
}

const trials = z
  .array(z.number().nonnegative().max(10000).nullable())
  .min(1)
  .max(30);
const run = z.strictObject({
  recipe: recipeSchema,
  attempts: trials.describe(
    "Measured values in order. Use null for an unsuccessful attempt without a measurement. Preserve measured zeros.",
  ),
});
export const compareSchema = z.strictObject({
  unit: z.enum(["m", "s"]),
  a: run,
  b: run,
});
export function compareFlights({ unit, a, b }) {
  function summarize(run) {
    const { recipe } = resolveRecipe(run.recipe);
    const values = run.attempts.filter((n) => n !== null).sort((a, b) => a - b);
    const mid = Math.floor(values.length / 2);
    const median = values.length
      ? (values[(values.length - 1) >> 1] + values[mid]) / 2
      : null;
    return {
      recipe,
      attempts: run.attempts,
      measured: values.length,
      unmeasured_failures: run.attempts.length - values.length,
      median,
    };
  }
  const first = summarize(a),
    second = summarize(b);
  const keys = new Set([
    ...Object.keys(first.recipe),
    ...Object.keys(second.recipe),
  ]);
  return {
    unit,
    a: first,
    b: second,
    changed_fields: [...keys].filter(
      (k) =>
        JSON.stringify(first.recipe[k]) !== JSON.stringify(second.recipe[k]),
    ),
    difference_b_minus_a:
      first.median === null || second.median === null
        ? null
        : second.median - first.median,
    evidence:
      "User-entered observations. Medians use measured attempts. Compare the failure counts and check paper stock, trim, release and room before interpreting a difference.",
  };
}
