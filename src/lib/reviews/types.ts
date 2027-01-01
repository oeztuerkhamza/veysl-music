/**
 * Google-sourced review data.
 *
 * Deliberately separate from `src/content/testimonials.ts`: those are
 * first-party quotes the couple gave us directly, and only those may ever feed
 * schema.org `aggregateRating`. Google's structured-data guidelines forbid
 * marking up ratings collected on another platform as your own — doing it is a
 * documented cause of manual actions. These are displayed with attribution and
 * a link back to Google, and nothing more.
 */

export interface GoogleReview {
  /** Reviewer's display name as Google returns it. Shown verbatim — never abbreviated or edited. */
  authorName: string;
  /** Reviewer's Google profile photo, stored locally. */
  authorPhotoUrl: string;
  rating: number;
  /** Review body. May be empty — a star-only rating is valid on Google. */
  text: string;
  /** Localised "vor 2 Monaten" string, computed from `publishedAt`. */
  relativeTime: string;
  /** ISO timestamp, for `<time dateTime>`. */
  publishedAt: string;
}

export interface GoogleReviewSummary {
  /** Average across all ratings, as Google computes it. */
  rating: number;
  /** Total number of ratings — including star-only ones with no text. */
  totalCount: number;
  /** The reviews in the snapshot, not all of them. */
  reviews: GoogleReview[];
  /** Link to the full profile, so visitors can read the rest. */
  profileUrl: string;
  /** Link that opens Google's own "write a review" dialog for this place. */
  writeReviewUrl: string;
}
