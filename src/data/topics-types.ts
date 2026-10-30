/**
 * Shared types and helpers for the 36 long-tail SEO topic pages.
 *
 * Content rules (E-E-A-T):
 *   - No fabricated prices, timetables, store names or operating guarantees.
 *   - Dated facts are labelled with their verification date (20 October 2026).
 *   - The site is an independent third-party guide; official links are neutral sources.
 */

export type TopicCategory =
	| 'visit'
	| 'transport'
	| 'history'
	| 'nearby'
	| 'food'
	| 'itineraries';

export interface TopicSection {
	heading: string;
	paragraphs?: string[];
	bullets?: string[];
	callout?: string;
}

export interface TopicFaq {
	q: string;
	a: string;
}

export interface Topic {
	category: TopicCategory;
	slug: string;
	/** Visible H1. */
	h1: string;
	/** Title tag (without site suffix; the layout appends it where useful). */
	metaTitle: string;
	metaDescription: string;
	lead: string;
	updated: string;
	facts?: [string, string][];
	blocks: TopicSection[];
	faqs: TopicFaq[];
	/** Full paths of related guides, e.g. 'visit/entry-fee'. */
	related: string[];
}

/** Human-readable labels for each category, used in navigation and breadcrumbs. */
export const CATEGORY_LABELS: Record<TopicCategory, string> = {
	visit: 'Plan your visit',
	transport: 'Getting here',
	history: 'History & culture',
	nearby: 'Nearby attractions',
	food: 'Food & drink',
	itineraries: 'Itineraries'
};

/** Verification date applied to all dated facts in this batch. */
export const TOPIC_UPDATED = '20 October 2026';

/** Absolute path for a topic (with trailing slash, matching the Astro directory build). */
export function topicPath(t: Topic): string {
	return `/${t.category}/${t.slug}/`;
}

/** Resolve a full "category/slug" related reference to its Topic, if present. */
export function resolveRelated(ref: string, all: Topic[]): Topic | undefined {
	const [category, slug] = ref.split('/');
	return all.find((t) => t.category === category && t.slug === slug);
}
