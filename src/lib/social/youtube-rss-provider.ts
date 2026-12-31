/**
 * YouTube publishes a public RSS/Atom feed per channel at
 * `https://www.youtube.com/feeds/videos.xml?channel_id=<ID>` — no API key,
 * no OAuth, no quota, no Google Cloud project. This provider is the one feed
 * in this module that is genuinely automatic and free.
 *
 * The feed needs the channel's internal `UC…` ID; the public `@handle` doesn't
 * work as a query param. It is fixed here for `@djveysofficial` and can be
 * overridden with `YOUTUBE_CHANNEL_ID`. This provider used to read it from the
 * public `@handle` page. YouTube does not answer server requests for that page
 * reliably (consent redirect, then 404, checked 2026-12-31), and the home page
 * then showed an empty section without any error in the log. The feed answers.
 * See docs/SOCIAL-FEED.md for operational detail.
 */
import { youTubeThumbnailUrl } from './embed';
import { cacheRemoteImage } from './media-cache';
import type { SocialPost, SocialProvider } from './types';

const CHANNEL_ID = process.env.YOUTUBE_CHANNEL_ID?.trim() || 'UCTQ2T7c-TQEZe9Dp1Se96oQ';
const FEED_REVALIDATE_SECONDS = 60 * 60; // ~1h, per the caching strategy in docs/SOCIAL-FEED.md

interface RawEntry {
  videoId: string;
  title: string;
  published: string;
}

function matchTag(block: string, tag: string): string {
  const match = block.match(new RegExp(`<${tag}>([\\s\\S]*?)</${tag}>`));
  return match ? decodeXmlEntities(match[1].trim()) : '';
}

function decodeXmlEntities(value: string): string {
  return value
    .replace(/<!\[CDATA\[/g, '')
    .replace(/\]\]>/g, '')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .trim();
}

/**
 * Minimal regex-based Atom parser — deliberately not a new `xml2js`/
 * `fast-xml-parser` dependency (CONTRACT.md: no heavy deps without asking).
 * YouTube's feed shape is stable and small; this only ever reads the four
 * fields below out of each `<entry>` block.
 */
function parseYouTubeFeed(xml: string): RawEntry[] {
  const entries: RawEntry[] = [];
  const entryPattern = /<entry>([\s\S]*?)<\/entry>/g;
  let match: RegExpExecArray | null;

  while ((match = entryPattern.exec(xml))) {
    const block = match[1];
    const videoId = matchTag(block, 'yt:videoId');
    if (!videoId) continue;
    entries.push({
      videoId,
      title: matchTag(block, 'title'),
      published: matchTag(block, 'published'),
    });
  }

  return entries;
}

async function toSocialPost(entry: RawEntry): Promise<SocialPost> {
  return {
    id: `youtube-${entry.videoId}`,
    platform: 'youtube',
    permalink: `https://www.youtube.com/watch?v=${entry.videoId}`,
    type: 'video',
    caption: entry.title || null,
    thumbnailUrl: await cacheRemoteImage(youTubeThumbnailUrl(entry.videoId)),
    postedAt: entry.published || new Date().toISOString(),
  };
}

export class YouTubeRssProvider implements SocialProvider {
  async fetchPosts(limit: number): Promise<SocialPost[]> {
    const feedUrl = `https://www.youtube.com/feeds/videos.xml?channel_id=${encodeURIComponent(CHANNEL_ID)}`;
    const res = await fetch(feedUrl, { next: { revalidate: FEED_REVALIDATE_SECONDS } });
    if (!res.ok) return [];

    const xml = await res.text();
    const entries = parseYouTubeFeed(xml).slice(0, limit);
    return Promise.all(entries.map(toSocialPost));
  }
}
