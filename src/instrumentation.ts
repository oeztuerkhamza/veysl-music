/**
 * Läuft einmal beim Serverstart. Holt Web-Fassungen von Clips nach, die vor
 * dieser Funktion hochgeladen wurden oder deren Umwandlung ein Neustart
 * abgebrochen hat. Ohne `await`: der Server soll nicht darauf warten.
 */
export async function register() {
  if (process.env.NEXT_RUNTIME === 'nodejs') {
    const { createMissingWebCopies } = await import('./lib/clip-web-copy');
    void createMissingWebCopies();
  }
}
