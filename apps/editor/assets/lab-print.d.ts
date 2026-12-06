import type { jsPDF } from 'jspdf'
import type { PlanePlan } from '../../../packages/planes/types.ts'

export const labPrintLocales: readonly ['pt-BR', 'zh-Hans', 'de', 'fr', 'it', 'ja', 'tr']
export type LabPrintLocale = typeof labPrintLocales[number]
export type LabPrintLocalization = {
  locale: string
  translate: (text: string) => string
  number: (value: number) => string
  font?: string
}
export function labPrintFont(locale: string): string | undefined
export function setLabPdfLanguage(doc: jsPDF, locale: string): void
export function labPrintTranslation(locale: string, copy: Record<string, string>): LabPrintLocalization
export function localizePlanePrint(plan: PlanePlan, localization: LabPrintLocalization): PlanePlan
export function localizedPrintLines(doc: jsPDF, value: string, width: number, locale: string): string[]
