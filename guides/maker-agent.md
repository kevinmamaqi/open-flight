# Make a paper flyer with your assistant

Open Flight turns an idea into a sheet you can print, a guide you can follow and an experiment you can repeat. The assistant you already use interprets your words or picture. The maker service builds the paper geometry. You can make an airplane from a sketch's silhouette and colors, or choose a published butterfly, spinner, ring or tandem glider. [Start here](https://openflight.design/agents/)

## Add it to your assistant

Use `https://openflight.design/mcp` with Streamable HTTP and no authentication. The server asks for no Open Flight account. Its four tools work without the optional skills. Your host controls access to custom connections.

| Client | Install | First-use check |
| --- | --- | --- |
| ChatGPT | Open Plugins, select **+ → Add custom MCP server**, give it the name Open Flight, enter the URL and choose no authentication. Review, create and install the custom plugin. | Start a new chat, select Open Flight with **@**, and ask for a whole-sheet A4 airplane in Spanish. [OpenAI setup](https://developers.openai.com/plugins/deploy/connect-chatgpt) |
| Claude web or Desktop | Open **Customize → Connectors → + Add → Add custom connector**, enter Open Flight and the URL, then continue. Managed workspaces may require an owner to add it first. | Enable the connector in a fresh chat and ask for the materials for the Maple spinner. [Anthropic setup](https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp) |
| Claude Code | Run `claude mcp add --transport http openflight https://openflight.design/mcp`. | Run `claude mcp get openflight`. In a session, ask it to make a Letter-size paper dart. |
| OpenCode v2 | Run `opencode mcp add openflight --url https://openflight.design/mcp` in the project. For manual setup, put `{"type":"remote","url":"https://openflight.design/mcp","oauth":false}` under `mcp.servers.openflight`. On v1 the server entry is directly under `mcp`. | Run `opencode mcp list`, then request a kit. [OpenCode configuration](https://opencode.ai/docs/mcp-servers/) |
| Hermes Agent | Run `hermes mcp add openflight --url https://openflight.design/mcp` and select the four maker tools. Alternatively add the YAML below to the active profile. | Start a fresh Hermes conversation. Ask it to use Open Flight to make a printable rather than searching the web. [Hermes MCP guide](https://hermes-agent.nousresearch.com/docs/user-guide/features/mcp) |
| Other MCP clients | Choose a remote HTTP server, give it the URL, then refresh its tools. A stdio-only host can start the source adapter below. | Check for `make_flyer` and request a printable. |

```yaml
mcp_servers:
  openflight:
    url: https://openflight.design/mcp
```

A browser GET on the MCP endpoint can return 405. Use the setup page for people and an MCP client for discovery. A hosted account needs the public HTTPS URL. A loopback URL works for clients running on the same machine. If a managed account hides the custom-server action, its administrator controls that setting. To disconnect, remove Open Flight in the same client configuration. Existing downloads still open offline.

## Verified clients

On 30 November 2026 the production endpoint passed both the MCP 2025-11-25 handshake and the 2026-07-28 client journey. ChatGPT used an attached PNG to generate a whole-sheet Letter Delta Comet with three reference colors and the matching first fold. Claude’s hosted connector and the upstream Hermes Agent HTTP client each returned the Spanish A4 Maple spinner PDF. Claude Code 2.1.332 and OpenCode 2.0.16 each reported a connected production server. The stdio profile returned the Russian Blue morpho sheet. The downloaded custom Letter airplane printed in Chrome as two 612 × 792 point pages. Physical launch performance still calls for a measured real-world trial.

## What to say

- “I drew a blue and gold manta ray. Make me a paper airplane inspired by it on US Letter. I have no scissors.” Expect a whole-sheet delta, colors drawn from the reference and a front and reverse at 215.9 × 279.4 mm. Look for the matching guide and keep the ZIP.
- “Dame una actividad sobre la dispersión de semillas. Tengo tijeras y clips pequeños.” Expect the Spanish Maple spinner sheet, a first cut and a drop from a fixed height. Supply the local paper size if it matters.
- “Я застрял на третьем сгибе. Вот фото.” Keep the earlier recipe in the chat. The assistant can compare visible landmarks with the numbered instruction and show the corresponding diagram.
- “I changed the winglets. Compare these launches, including the one that failed.” Give the two recipes, one unit and each attempt in order. A comparison reports measured medians and unmeasured failures separately.

## Open, print, fold

For an airplane, **kit.zip** contains the self-contained print page, front and reverse SVGs, illustrated guide, folded preview, recipe and a blank trial log. Open **print.html** and choose **Print or save PDF**. Choose the paper in the recipe, actual size, and no margins, browser headers or footers. For duplex, flip on the long edge. Measure the 50 mm bar with a ruler. If it is short, turn off “fit to page.” An airplane in whole-sheet mode folds the stock edges. In cut mode follow the heavy border. The Needle has a particular sheet ratio and requires a cut on US Letter.

For a butterfly or flying object, open the published PDF and the illustrated model page. Several flying objects share a booklet. Keep its page fragment when sharing a link. Follow the supplies and launch for that particular model. Start indoors in a clear space and send a hand-launched glider away from other people. A trial only establishes what happened with that build and release.

## Install the skills

Download the [portable plugin ZIP](https://openflight.design/agents/open-flight-plugin.zip). It contains a root `plugin.json`, a Streamable HTTP `mcp.json` and two skill folders. Use the source folder itself in hosts that import portable plugins. For file-based skill discovery, copy the individual skill folders with their references intact into a supported skills directory, then connect the MCP endpoint separately. Claude Code supports project `.claude/skills/`; OpenCode supports project `.opencode/skills/`. Hosts may prefix MCP tool names with the connection name. Use the names that the client discovers. Hosted ChatGPT custom-server setup discovers the tools and coaching instructions directly. After creation, select **Connect Open Flight**, then **Try in chat**. Claude detects **No sign-in** before you add the connector. In manual permission mode, it may ask for each tool the first time you use it. **Allow once** works for the current call.

The [maker skill](../agent-plugin/skills/open-flight-maker/SKILL.md) handles visual briefs, supplies, accessible coaching, supported adjustments and print exports. The [trials skill](../agent-plugin/skills/open-flight-trials/SKILL.md) handles measured observations, failures, comparisons and a next experiment. The portable manifest declares the public server. A public directory listing is a separate distribution action.

## Operations and data

| Operation | Inputs | Returns |
| --- | --- | --- |
| `find_models` | Optional family and file language | Names, IDs, materials, fold counts and actual adjustable ranges for each airplane. |
| `make_flyer` | Model ID, paper and language. Optional airplane edge, keel, winglets, livery and three hex colors. | Versioned recipe, files, first action, scale, launch, trim table, teaching question, credit and evidence. |
| `get_fold` | Returned recipe and a one-based step | The instruction and an illustrated link for exactly those settings. |
| `compare_flights` | Two recipes and 1–30 attempts per condition in metres or seconds | Both original sequences, measured counts, failed unmeasured counts, medians, changed recipe fields and the difference B minus A. |

All four operations also accept HTTP JSON POSTs at `/api/maker/v1/<operation>`. Get the [OpenAPI description](https://openflight.design/api/maker/v1/openapi.json) for the input fields. A short first request is:

```sh
curl --json '{"model":"A4","paper":"US_LETTER","language":"es","edge":"whole","palette":["#17385d","#c6973e","#70acc1"]}' https://openflight.design/api/maker/v1/make_flyer
```

For a normal download, present the returned ZIP link immediately. The file already exists on demand. A host file library may be unable to fetch a URL that opens normally in the maker’s browser. For an explicit airplane attachment, send `delivery: "inline_zip"` with the same recipe. MCP returns a binary embedded resource and JSON with its filename, length and SHA-256. Plain HTTP returns the same data as a Base64 blob in `attachment.blob`. Hosts that support binary tool results can save it without contacting the download URL. Rendering a binary result as a chat attachment depends on the host. Published PDFs for butterflies and flying objects use their catalog links.

Keep the complete recipe from the result, including its revision, when asking for another fold or saving a trial. Links encode the design choices. People you share a link with can reproduce the design. Each source change affecting the edition can retire a revision. Download the ZIP for an enduring copy. Reopening a stale link reports the change. Requesting a new kit gives you the current edition.

The photo and its metadata stay with the host you gave them to. Tool inputs have closed, bounded schemas. The application has no maker accounts, cookies, request-body logs, model calls or persistent trial records. Hosting and assistant providers apply their own policies. Compare locally if you want numeric results to stay on your device. Production feedback storage is off.

An operator may separately enable a fifth tool for volunteered outcomes. It requires **both** `MAKER_FEEDBACK=on` and a bound `MAKER_DB` initialized with [the aggregate table](maker-feedback.sql). Each explicit share increments one row keyed by UTC day, model family and one of four outcomes. It collects no identity, free text, model settings, image or trial values. These are counts of reports; repeat reports can contribute multiple times. After an uncertain result, avoid an automatic retry. Turning off the binding or switch removes the tool. Data retention and purging of existing aggregate rows are operator decisions.

## Run and verify a private copy

From the checkout, with the project's pinned Bun release:

```sh
bun install --frozen-lockfile --ignore-scripts
bun run maker --http --port 8791
```

Connect a local client to `http://127.0.0.1:8791/mcp`. Its dynamic airplane files use that loopback origin. Published activity PDFs and model pages point to the Open Flight catalog. The public source also contains the static site under `docs/`. For a private-source checkout, build the static site with `bun run build:site` to serve its local copy.

For stdio, configure `bun` as the command and the **absolute path** to `apps/maker-agent/local.mjs` as the sole argument. Omit `--http`. It starts without an API key and generates links to the public artifact host. The older workspace-backed studio MCP remains available through `bun run mcp --workspace <directory>` for saved studio revisions and export jobs.

```sh
bun test tests/maker-agent.test.js
node scripts/check_maker.mjs http://127.0.0.1:8791
```

The black-box journey checks two protocol generations, the four advertised tools, a personalized Letter sheet, fold diagram, preview, source, numerical comparison and equivalent HTTP result. The check uses synthetic numbers. A physically measured launch and a first-time maker session require separate evidence.

## Distribution and teaching

For a classroom or family, share the [ready-made printable](https://openflight.design/agents/example/print.html) and its [fold guide](https://openflight.design/agents/example/guide.html). Both work before anyone installs a connector. A teacher can print a single copy, check the scale, and compare two hand launches. For a maker audience, show the initial sketch, the returned colors, both sides of the printed sheet and one real flight. Label a digital preview as an illustration until an actual build is available. Credit the model and its original designer where present. [Design terms](https://openflight.design/use/)
