import type { PlanePlan, PlaneStep } from '../../../../packages/planes/types.ts'
import type { LabPrintLocalization } from '../lab-print.js'
export function foldSvg(plan: PlanePlan, step: PlaneStep): string
export function planeGuide(plan: PlanePlan, localization?: LabPrintLocalization): string
