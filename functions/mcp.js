// Used by explicit Pages builds from the checkout root. The public docs-root
// build gets a self-contained copy of the same runtime from build_maker.mjs.
export { onRequest } from '../dist/cloudflare-input/functions/_maker-runtime/handler.js'
