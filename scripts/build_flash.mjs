import { mkdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { createCanvas, loadImage } from '@napi-rs/canvas'
import { planePdf, planeSpecimen } from '../packages/planes/index.ts'
import { flashIds, flashPlane } from './flash-planes.mjs'

export async function buildFlash(dir) {
  mkdirSync(dir, { recursive: true })
  for (const id of flashIds) {
    const svg = planeSpecimen(flashPlane(id)).replace('<svg ', '<svg width="1260" height="666" ')
    const canvas = createCanvas(1260, 666)
    canvas.getContext('2d').drawImage(await loadImage(Buffer.from(svg)), 0, 0)
    writeFileSync(join(dir, id + '.webp'), canvas.toBuffer('image/webp', 94))
    for (const locale of ['en', 'es', 'ru'])
      for (const paper of ['A4', 'US_LETTER']) {
        writeFileSync(
          join(dir, id + '-' + paper + '-' + locale + '.pdf'),
          planePdf(flashPlane(id, paper, locale)),
        )
      }
  }
}
