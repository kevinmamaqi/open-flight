import type { PlanePlan } from '../../../../packages/planes/types.ts'
import type { jsPDF } from 'jspdf'
import type { LabPrintLocalization } from '../lab-print.js'
export function planePdfBytes(
  plan: PlanePlan,
  jsPdfClass: typeof jsPDF,
  fonts: { text: string; bold: string; display: string },
  localization?: LabPrintLocalization,
): Uint8Array
