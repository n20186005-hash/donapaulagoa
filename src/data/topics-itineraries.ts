import type { Topic } from './topics-types';

/** Itineraries & combined-route topics (6). */
export const ITINERARY_TOPICS: Topic[] = [
	{
		category: 'itineraries',
		slug: 'one-hour',
		h1: 'Dona Paula View Point: 1-Hour Visit',
		metaTitle: 'Dona Paula 1-Hour Visit: Short Stop Plan',
		metaDescription:
			'Dona Paula View Point 1-hour visit: a tight plan for the viewpoint, jetty and photos, with timing for a short, efficient stop.',
		lead: 'A tight one-hour plan for Dona Paula View Point — the viewpoint, jetty and photos, with realistic timing for a short, efficient stop.',
		updated: '20 October 2026',
		facts: [
			['Allow', '~45–60 minutes'],
			['Focus', 'Viewpoint + jetty + photos'],
			['Skip', 'Long walks / far stops'],
			['Best', 'Off-peak for a quick look']
		],
		blocks: [
			{
				heading: 'The one-hour plan',
				paragraphs: [
					'If you only have an hour, focus on the headland itself: arrive, walk the renovated promenade, take in the Arabian Sea horizon from the jetty, and photograph the view.'
				],
				bullets: [
					'0–10 min: arrive, orient with the map pin.',
					'10–40 min: promenade, jetty, photos.',
					'40–60 min: a short rest, then return transport.'
				]
			},
			{
				heading: 'Making it efficient',
				paragraphs: [
					'Pre-arrange transport to avoid waiting, keep the walk short, and avoid adding Miramar or other stops if your time is fixed.'
				],
				callout:
					'Sixty minutes is a planning allowance, not a guaranteed slot. Access checks, queues and weather can extend the visit.'
			}
		],
		faqs: [
			{
				q: 'How long should I spend at Dona Paula?',
				a: 'About 45–60 minutes covers the viewpoint, jetty and photos. Allow extra for access checks, queues and your own pace.'
			},
			{
				q: 'Can I see Dona Paula in one hour?',
				a: 'Yes — focus on the headland itself and skip farther stops like Miramar. Pre-arrange transport to keep it tight.'
			},
			{
				q: 'What can I skip on a short visit?',
				a: 'Skip long walks and separate attractions. Stay at the viewpoint and jetty, then leave time for return transport.'
			}
		],
		related: ['visit/timings', 'visit/photo-spots', 'transport/from-panaji', 'visit/sunset']
	},
	{
		category: 'itineraries',
		slug: 'half-day-miramar',
		h1: 'Dona Paula & Miramar Half-Day',
		metaTitle: 'Dona Paula Miramar Half-Day Itinerary',
		metaDescription:
			'Dona Paula and Miramar half-day itinerary: a coastal 2–3 hour route linking the viewpoint with the beach and a café break.',
		lead: 'A coastal half-day linking Dona Paula and Miramar — a 2–3 hour route combining the viewpoint, a beach stretch and a café break.',
		updated: '20 October 2026',
		facts: [
			['Duration', '2–3 hours'],
			['Stops', 'Dona Paula → Miramar → café'],
			['Transport', 'Taxi / auto between them'],
			['Best', 'Late afternoon for sunset']
		],
		blocks: [
			{
				heading: 'The half-day route',
				paragraphs: [
					'Arrive mid-morning or late afternoon. Walk the renovated promenade and viewpoint, photograph the Arabian Sea horizon, then loop toward Miramar Beach for a short sea-facing stretch before a café break and the return to Panaji.'
				],
				bullets: [
					'Dona Paula viewpoint & jetty (45–60 min).',
					'Promenade walk + photos (30 min).',
					'Miramar Beach stop (30–45 min).',
					'Café break, then return transport.'
				]
			},
			{
				heading: 'Timing tips',
				paragraphs: [
					'Late afternoon works well for softer light and a possible sunset. Keep transport buffered, and confirm current beach and café hours.'
				],
				callout:
					'The times are planning allowances, not guaranteed travel times. Traffic and access checks can extend the route.'
			}
		],
		faqs: [
			{
				q: 'How do I spend a half-day at Dona Paula and Miramar?',
				a: 'Viewpoint and jetty (45–60 min), a promenade walk and photos (30 min), Miramar Beach (30–45 min), then a café break and return. Allow 2–3 hours total.'
			},
			{
				q: 'Is Miramar worth adding?',
				a: 'Yes — it is a broad urban beach a short hop away and pairs naturally with the headland viewpoint for a coastal half-day.'
			},
			{
				q: 'What time should we start?',
				a: 'Mid-morning or late afternoon. Late afternoon suits softer light and a possible sunset; keep return transport buffered.'
			}
		],
		related: ['nearby/miramar-beach', 'transport/from-miramar', 'food/jetty-cafes-snacks', 'visit/sunset']
	},
	{
		category: 'itineraries',
		slug: 'family-science-centre',
		h1: 'Dona Paula Family Day Trip',
		metaTitle: 'Dona Paula Family Day with Science Centre',
		metaDescription:
			'Dona Paula family day trip: combining the viewpoint with the Goa Science Centre, with pacing, rest and child-safety tips.',
		lead: 'A family day combining Dona Paula with the Goa Science Centre — pacing, rest stops, child safety at the sea edge, and planning the indoor option.',
		updated: '20 October 2026',
		facts: [
			['Stops', 'Viewpoint + Science Centre'],
			['Pace', 'Gentle; rest often'],
			['Indoor', 'Science Centre if weather poor'],
			['Safety', 'Railings, no water edge']
		],
		blocks: [
			{
				heading: 'A family-friendly order',
				paragraphs: [
					'Start with a short, gentle visit to the Dona Paula viewpoint, then move to the Goa Science Centre near Miramar — a good indoor option, especially if coastal weather is poor.'
				],
				bullets: [
					'Viewpoint & jetty (about 1 hr, paced).',
					'Break / café.',
					'Science Centre (check 09:30–18:00, last entry 17:30).'
				]
			},
			{
				heading: 'Keeping it comfortable',
				paragraphs: [
					'Carry water and sun protection, confirm toilet and shade availability, and keep children behind railings at all times. The Science Centre is a strong weather-alternative.'
				],
				callout:
					'Confirm the Science Centre’s current opening, tickets and accessibility before adding it. The two stops have separate arrangements.'
			}
		],
		faqs: [
			{
				q: 'How do I plan a Dona Paula family day?',
				a: 'A short viewpoint visit, a break, then the Goa Science Centre near Miramar. Keep the pace gentle and confirm the centre’s hours and tickets.'
			},
			{
				q: 'Is the Science Centre good with kids?',
				a: 'Yes, and it is a useful indoor alternative in poor weather. Confirm current admission and any age-specific activities beforehand.'
			},
			{
				q: 'What safety tips matter with children?',
				a: 'Keep kids behind railings, carry water and sun protection, and check toilet and shade availability before relying on them.'
			}
		],
		related: ['nearby/goa-science-centre', 'visit/with-kids', 'itineraries/rainy-day', 'food/vegetarian-family']
	},
	{
		category: 'itineraries',
		slug: 'sunset-evening',
		h1: 'Dona Paula Sunset Evening Itinerary',
		metaTitle: 'Dona Paula Sunset Evening Itinerary',
		metaDescription:
			'Dona Paula sunset evening itinerary: timing the viewpoint, dinner and drinks, and the return trip after dark.',
		lead: 'An evening plan built around the Dona Paula sunset — timing the viewpoint, dinner and drinks, and the return trip after dark.',
		updated: '20 October 2026',
		facts: [
			['Window', 'Late afternoon to after sunset'],
			['Flow', 'Viewpoint → dinner → return'],
			['Transport', 'Pre-arrange post-sunset pickup'],
			['Check', 'Venue hours & booking']
		],
		blocks: [
			{
				heading: 'Timing the sunset',
				paragraphs: [
					'Arrive 30–45 minutes before the current sunset time for a quieter view and photos. Check the sunset time for your date rather than guessing.'
				]
			},
			{
				heading: 'Dinner and the return',
				paragraphs: [
					'After the view, move to a nearby restaurant or bar. The jetty approach can be busy around sunset, so pre-arrange return transport and pick up away from the congested core if needed.'
				],
				callout:
					'Confirm venue hours, last kitchen times and any booking or age rules beforehand. The times are planning allowances, not guarantees.'
			}
		],
		faqs: [
			{
				q: 'How do I plan a Dona Paula sunset evening?',
				a: 'Arrive before the current sunset time, watch the view, then dine nearby. Pre-arrange return transport, as the jetty approach is busy around sunset.'
			},
			{
				q: 'Where should I eat after sunset?',
				a: 'Choose by atmosphere and group; confirm hours, booking and last kitchen times. See the sunset dining guide for category options.'
			},
			{
				q: 'Is it safe to return after dark?',
				a: 'Yes with pre-arranged transport. Keep buffer time and avoid relying on informal rides; follow local traffic directions.'
			}
		],
		related: ['visit/sunset', 'food/sunset-dining-drinks', 'itineraries/half-day-miramar', 'transport/from-panaji']
	},
	{
		category: 'itineraries',
		slug: 'panaji-one-day',
		h1: 'Panaji One-Day Itinerary with Dona Paula',
		metaTitle: 'Panaji One-Day Itinerary with Dona Paula',
		metaDescription:
			'Panaji one-day itinerary with Dona Paula: a full-day coast-and-city route linking the viewpoint, Miramar, heritage and food.',
		lead: 'A full-day Panaji itinerary with Dona Paula — a coast-and-city route linking the viewpoint, Miramar, heritage and food, with realistic timing.',
		updated: '20 October 2026',
		facts: [
			['Duration',	'Full day (flexible)'],
			['Stops',	'Dona Paula → Miramar → Panaji heritage → food'],
			['Transport',	'Taxi / auto + walking'],
			['Pace',	'Relaxed; buffer between stops']
		],
		blocks: [
			{
				heading: 'A coast-and-city day',
				paragraphs: [
					'Start at Dona Paula for the viewpoint and jetty, then continue to Miramar Beach, move into Panaji’s heritage old quarter, and finish with a Goan meal — a route that mixes coast and culture.'
				],
				bullets: [
					'Morning: Dona Paula viewpoint & jetty.',
					'Midday: Miramar Beach + café / lunch.',
					'Afternoon: Panaji heritage walk.',
					'Evening: Goan dinner, then return.'
				]
			},
			{
				heading: 'Keeping it workable',
				paragraphs: [
					'Keep transport buffered between stops and reverse the coast/city order if you prefer to beat the heat. Confirm each stop’s current hours before the day.'
				],
				callout:
					'Timings are planning allowances, not guarantees. Traffic, access checks and weather can extend the route; stay flexible.'
			}
		],
		faqs: [
			{
				q: 'Can I see Dona Paula and Panaji in one day?',
				a: 'Yes — a relaxed full day can link Dona Paula, Miramar, Panaji’s heritage and a Goan meal. Keep transport buffered and confirm hours.'
			},
			{
				q: 'What order works best?',
				a: 'Coast first (Dona Paula, Miramar), then Panaji heritage, ending with dinner; reverse it to avoid the hottest hours if you prefer.'
			},
			{
				q: 'Is this too much for one day?',
				a: 'It is a full but flexible plan. Drop a stop (e.g. Miramar or the heritage walk) if you want a slower pace.'
			}
		],
		related: ['nearby/panaji-heritage', 'transport/from-panaji', 'itineraries/half-day-miramar', 'food/goan-seafood']
	},
	{
		category: 'itineraries',
		slug: 'rainy-day',
		h1: 'Dona Paula Rainy Day Alternatives',
		metaTitle: 'Dona Paula Rainy Day Alternatives',
		metaDescription:
			'Dona Paula rainy day alternatives: what to do when coastal weather is poor, indoor options nearby, and safer planning tips.',
		lead: 'When coastal weather turns poor at Dona Paula — indoor alternatives, safer planning, and how to keep the day useful without forcing the shoreline.',
		updated: '20 October 2026',
		facts: [
			['Trigger',	'Heavy rain / rough sea'],
			['Indoor',	'Goa Science Centre near Miramar'],
			['Avoid',	'Shoreline & exposed edges'],
			['Plan',	'Flexible; confirm hours']
		],
		blocks: [
			{
				heading: 'When the coast is not the plan',
				paragraphs: [
					'If rain, rough seas or storms make the headland unpleasant, shift to indoor options. The Goa Science Centre near Miramar is a strong alternative with its own hours to confirm.'
				],
				callout:
					'Do not push a shoreline visit in poor weather. Exposed edges are slippery and the sea is dangerous; keep children and pets away from the water.'
			},
			{
				heading: 'Building a wet-weather day',
				paragraphs: [
					'Combine a short, safe look at the viewpoint (if conditions allow) with an indoor stop, then a relaxed meal. Confirm each venue’s current opening before you set out.'
				],
				bullets: [
					'Check the Science Centre’s 09:30–18:00 window.',
					'Choose a café or restaurant with covered access.',
					'Keep transport flexible for downpours.'
				]
			}
		],
		faqs: [
			{
				q: 'What can I do at Dona Paula on a rainy day?',
				a: 'If the coast is poor, shift to indoor options like the Goa Science Centre near Miramar. Avoid the shoreline and exposed edges in heavy rain.'
			},
			{
				q: 'Is the viewpoint safe in heavy rain?',
				a: 'Use caution — edges are slippery and the sea is rough. A short, safe look may be fine, but do not force a shoreline visit in storms.'
			},
			{
				q: 'Where should I go instead of the beach?',
				a: 'The Goa Science Centre near Miramar is the main indoor alternative, plus covered cafés and restaurants. Confirm current hours before you travel.'
			}
		],
		related: ['itineraries/family-science-centre', 'nearby/goa-science-centre', 'visit/monsoon', 'food/jetty-cafes-snacks']
	}
];
