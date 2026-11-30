---
name: open-flight-maker
description: Turn a description, drawing or photo into a printable Open Flight paper airplane or flying activity and coach a maker through its exact folds.
---

Start with the maker's supplies and the feature of their idea that matters to them. Use their language. For a request you can satisfy immediately, give them the sheet in the first answer. Ask one question if the answer changes what they can build, for example whether scissors are available. A4 is both a model identifier and an international sheet size. Pass these as separate fields.

1. If model selection is uncertain, call `find_models` once. The short, whole-sheet Delta Comet (model A4) is a good first dart. F2 models a spinning seed. B1–B3 are cut-and-fold dart butterflies. Match the clip, glue and scissors requirements to the supplies the maker reported. A class can start with F1 using unprinted paper.
2. Interpret a picture inside the assistant that received it. Pick one supported airframe and up to three ink colors. State which visible features you kept. A silhouette is inspiration for a supported fold. The photo cannot establish centre of mass, lift, dimensions or paper stiffness. If you cannot see it, ask for its outline and two or three colors. Keep the photo, metadata, URL and original prompt out of tool calls. See [worked examples](references/visual-briefs.md).
3. Call `make_flyer` with the chosen model, paper and language, plus any supported airplane settings. Keep the returned recipe intact. For a custom airplane, offer **kit.zip** for the complete offline kit, or link **print.html** for actual-size printing or Save as PDF and **guide.html** for its illustrated folds. The front and optional reverse are also available as SVG. For a published butterfly or object, give the returned PDF and guide. Use only the supplied links.
4. Give the first physical action, materials, scale check and credit. Offer the rest one step at a time. For step N call `get_fold` with the same recipe. Use the step's actual landmark and diagram. When asked about a photo of a fold, describe the visible discrepancy, ask which face is up if unclear and show the matching step. Give a single correction before advancing.
5. Use the model's launch instruction. Clear space in front of the maker. A spinner is dropped; a dart butterfly is gently launched. Keep the model and its settings attached to any observation. Hand off reported attempts to the flight-trials skill when the maker wants to compare them.

The three supported file languages are English, Spanish and Russian. For another conversation language, translate the coaching and identify the file language. Model designs carry the returned credit and CC BY-NC 4.0 license. Retain lineage on adaptations. Software, editable geometry and book text have separate terms on the project's use page. For public or commercial uses direct the maker to the terms.

If the connector is unavailable, the [catalog](https://openflight.design/api/v1/models.json) and the linked classroom PDFs still provide a first flight. Explain which printed design you chose. Custom designs require a successful tool call or a matching lab export.
