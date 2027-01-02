import { ChevronDown } from 'lucide-react';
import Image from 'next/image';
import { Reveal } from '@/components/motion/reveal';
import { Link } from '@/i18n/navigation';
import { PostBody } from '@/components/blog/post-body';
import { formatDate } from '@/lib/utils';
import type { WeddingReference } from '@/lib/weddings';
import { VideoFacade } from './video-facade';

interface WeddingEntryProps {
  wedding: WeddingReference;
  /** BCP-47-Tag für die Datumsformatierung, z. B. `de-DE`. */
  localeTag: string;
  /** Slug der Location-Seite, wenn es zu dieser Hochzeit eine veröffentlichte Location gibt. */
  venueSlug?: string;
  labels: {
    guests: string;
    story: string;
    photos: string;
    videos: string;
    play: string;
  };
}

/**
 * Eine Referenz-Hochzeit: links Paar, Eckdaten und Text, rechts die Bilder und
 * Videos. Auf schmalen Bildschirmen untereinander.
 *
 * Bewusst keine Karte mit Weiterleitung auf eine Detailseite: bei einer
 * Handvoll Referenzen kostet eine zweite Ebene mehr Klicks, als sie an
 * Übersicht bringt. Alle Fotos haben dasselbe Format und alle Handy-Clips
 * stehen hochkant, damit aus vielen Dateien ein ruhiges Raster wird.
 *
 * YouTube-Videos laufen über `VideoFacade`: Vorschaubild plus Abspielfläche,
 * das `<iframe>` entsteht erst nach dem Klick.
 */
export function WeddingEntry({ wedding, localeTag, venueSlug, labels }: WeddingEntryProps) {
  const venue =
    wedding.venue && venueSlug ? (
      <Link
        href={{ pathname: '/hochzeitslocation/[slug]', params: { slug: venueSlug } }}
        className="text-gold underline-offset-4 hover:underline"
      >
        {wedding.venue}
      </Link>
    ) : (
      wedding.venue
    );
  const meta = [
    wedding.city,
    venue,
    wedding.date ? formatDate(wedding.date, localeTag) : undefined,
    wedding.guestCount ? `${wedding.guestCount} ${labels.guests}` : undefined,
  ].filter((part) => Boolean(part));

  // Titelbild zuerst. Fehlt ein eigenes, ist es schon das erste Galeriefoto.
  const photos = wedding.cover
    ? [wedding.cover, ...wedding.gallery.filter((photo) => photo.src !== wedding.cover?.src)]
    : wedding.gallery;

  return (
    <article
      // Ankerpunkt der Bearbeitungsschicht: `WeddingEditor` hängt seine
      // Knöpfe an dieses Attribut, genau wie `EditOverlay` an
      // `[data-cms-slot]`. Es gibt damit keine zweite Liste, die veralten
      // könnte — eine neue Hochzeit ist automatisch bearbeitbar.
      data-wedding-id={wedding.id}
      // Sprungziel für Verlinkungen von Location- und Stadtseiten
      // (`/echte-hochzeiten#hochzeit-<id>`).
      id={`hochzeit-${wedding.id}`}
      className="relative grid scroll-mt-28 gap-8 border-t border-line pt-12 first:border-t-0 first:pt-0 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-12"
    >
      <div className="lg:sticky lg:top-28 lg:self-start">
        <Reveal>
          <header>
            <h2 className="font-display text-3xl text-ink sm:text-4xl">{wedding.coupleLabel}</h2>
            {meta.length > 0 ? (
              <ul className="mt-4 space-y-1 border-l border-gold pl-4 text-sm text-ink-muted">
                {meta.map((part, index) => (
                  <li key={index}>{part}</li>
                ))}
              </ul>
            ) : null}
          </header>
        </Reveal>

        {wedding.story ? (
          // Zugeklappt steht der Text trotzdem im HTML, also auch für Suchmaschinen.
          <details className="group mt-6">
            <summary className="flex cursor-pointer list-none items-center gap-2 text-sm font-medium text-gold [&::-webkit-details-marker]:hidden">
              {labels.story}
              <ChevronDown className="size-4 transition-transform group-open:rotate-180" aria-hidden />
            </summary>
            <div className="mt-4 text-sm">
              {/* Markdown → echte Elemente, nie `dangerouslySetInnerHTML` —
                  derselbe Renderer wie im Ratgeber. */}
              <PostBody body={wedding.story} />
            </div>
          </details>
        ) : null}
      </div>

      <div className="min-w-0 space-y-8">
        {photos.length > 0 ? (
          <section aria-label={labels.photos}>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {photos.map((photo) => (
                <Reveal key={photo.src}>
                  <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-surface-2">
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      sizes="(min-width: 1024px) 16rem, (min-width: 640px) 30vw, 50vw"
                      className="object-cover"
                    />
                  </div>
                </Reveal>
              ))}
            </div>
          </section>
        ) : null}

        {wedding.clips.length > 0 ? (
          <section aria-label={labels.videos}>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {wedding.clips.map((clip) => (
                <Reveal key={clip.src}>
                  <figure>
                    {/*
                      Selbst gehostete Datei, deshalb ein echtes <video> statt der
                      Klick-Fassade. `preload="metadata"` lädt nur den Dateikopf und
                      das erste Bild; `#t=0.1` sorgt dafür, dass auch iOS dieses
                      Bild zeigt statt einer schwarzen Fläche.
                    */}
                    <video controls preload="metadata" playsInline className="aspect-[9/16] w-full rounded-lg bg-black">
                      <source src={`${clip.src}#t=0.1`} type={clip.type} />
                    </video>
                    {clip.title ? (
                      <figcaption className="mt-2 text-sm text-ink-muted">{clip.title}</figcaption>
                    ) : null}
                  </figure>
                </Reveal>
              ))}
            </div>
          </section>
        ) : null}

        {wedding.videos.length > 0 ? (
          <section aria-label={labels.videos}>
            <div className="grid gap-3 sm:grid-cols-2">
              {wedding.videos.map((video) => (
                <Reveal key={video.id}>
                  <figure>
                    <VideoFacade
                      videoUrl={video.embedUrl}
                      posterSrc={video.thumbnailUrl}
                      posterAlt={video.title ?? `${labels.videos} — ${wedding.coupleLabel}`}
                      width={480}
                      height={360}
                      playLabel={labels.play}
                    />
                    {video.title ? (
                      <figcaption className="mt-2 text-sm text-ink-muted">{video.title}</figcaption>
                    ) : null}
                  </figure>
                </Reveal>
              ))}
            </div>
          </section>
        ) : null}
      </div>
    </article>
  );
}
