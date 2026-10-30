export type { Topic, TopicCategory, TopicSection, TopicFaq } from './topics-types';
export { CATEGORY_LABELS, TOPIC_UPDATED, topicPath, resolveRelated } from './topics-types';

import type { Topic } from './topics-types';
import { VISIT_TOPICS } from './topics-visit';
import { TRANSPORT_TOPICS } from './topics-transport';
import { HISTORY_TOPICS } from './topics-history';
import { NEARBY_TOPICS } from './topics-nearby';
import { FOOD_TOPICS } from './topics-food';
import { ITINERARY_TOPICS } from './topics-itineraries';

/** All 36 long-tail topic pages, grouped by category file for clarity. */
export const TOPICS: Topic[] = [
	...VISIT_TOPICS,
	...TRANSPORT_TOPICS,
	...HISTORY_TOPICS,
	...NEARBY_TOPICS,
	...FOOD_TOPICS,
	...ITINERARY_TOPICS
];

/** Topics within one category, in registry order. */
export function getTopicsByCategory(category: Topic['category']): Topic[] {
	return TOPICS.filter((t) => t.category === category);
}

/** Resolve a single topic by category + slug. */
export function getTopic(category: Topic['category'], slug: string): Topic | undefined {
	return TOPICS.find((t) => t.category === category && t.slug === slug);
}
