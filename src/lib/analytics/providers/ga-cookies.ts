/**
 * Drops GA's first-party cookies (`_ga`, `_ga_<id>`) after consent is revoked.
 * GA sets them on the registrable domain (`.dj-veys.de`), and a cookie can only
 * be expired with the same `domain` it was set with, so every parent domain of
 * the current host is tried as well as the host-only form.
 */
export function deleteGaCookies(): void {
  const labels = window.location.hostname.split('.');
  const domains = ['', ...labels.map((_, i) => `; domain=${labels.slice(i).join('.')}`)];
  document.cookie.split(';').forEach((entry) => {
    const name = entry.split('=')[0]?.trim();
    if (!name || !/^_ga/.test(name)) return;
    domains.forEach((domain) => {
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/${domain}`;
    });
  });
}
