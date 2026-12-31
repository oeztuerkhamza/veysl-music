import { notFound } from 'next/navigation';

/**
 * Fängt jede unbekannte Adresse unter einer Sprache ab. Ohne diese Route kommt
 * die unformatierte 404-Seite von Next, ohne Menü und ohne Weg zurück; so
 * erscheint `not-found.tsx` mit Kopf- und Fußzeile, weiterhin mit Status 404.
 *
 * `force-dynamic`: Sonst legte der Server für jede erfundene Adresse, die ein
 * Bot ausprobiert, eine eigene Datei im Seiten-Cache an.
 */
export const dynamic = 'force-dynamic';

export default function UnknownPage() {
  notFound();
}
