import type { Locale } from '@/i18n/routing';

/**
 * Geprüfte Angaben, die nur für eine einzige Stadt gelten: Sperrzeit,
 * Fahrstrecke, Samstagstermine im Standesamt, Hausregeln, Säle mit eigener
 * Webseite. Genutzt von `cities.ts` und `destination-cities.ts`, dargestellt
 * von `<LocalFacts>`.
 *
 * Regeln:
 *  - Jede Angabe wurde auf der Seite in `source` nachgelesen. Der Link steht
 *    auch auf der Seite, damit Paare sie selbst prüfen können.
 *  - Ein Saal ist eine Orientierung, keine Referenz: nie „hier haben wir
 *    gespielt", nie „Partner" (siehe .claude/BRAND-FACTS.md).
 *  - Stimmt der Satz mit ausgetauschtem Ortsnamen auch für die Nachbarstadt,
 *    gehört er nicht hierher.
 */
export interface LocalFact {
  title: { de: string } & Partial<Record<Locale, string>>;
  text: { de: string } & Partial<Record<Locale, string>>;
  source?: { label: string; url: string };
}
