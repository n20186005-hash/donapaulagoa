import type { Topic } from './topics-types';

/** Transport / directions topics (7). */
export const TRANSPORT_TOPICS: Topic[] = [
	{
		category: 'transport',
		slug: 'from-panaji',
		h1: 'Panjim to Dona Paula View Point',
		metaTitle: 'Panjim to Dona Paula View Point: Bus, Taxi & Route',
		metaDescription:
			'Panjim to Dona Paula View Point: bus and taxi options, the route via Dona Paula Circle, and how to confirm the final walk to the jetty.',
		lead: 'How to get from Panjim (Panaji) to Dona Paula View Point — the practical bus and taxi choices, the Dona Paula Circle route, and the final walk to the jetty.',
		updated: '20 October 2026',
		facts: [
			['Start', 'Panaji (also called Panjim)'],
			['Bus', 'Kadamba / city bus toward Dona Paula Circle'],
			['Taxi', 'Door-to-door from Panaji / Miramar'],
			['Final leg', 'Walk from Circle to the jetty viewpoint']
		],
		blocks: [
			{
				heading: 'By city bus',
				paragraphs: [
					'Panaji is the natural starting point. Kadamba / city bus services run toward Dona Paula Circle; KTCL publishes Panaji electric-bus information and a route search. Confirm the current service, boarding stop and final approach before you travel.'
				],
				callout:
					'A historic route announcement is not a timetable. Check KTCL’s current Panaji–Dona Paula service and the last return timing.'
			},
			{
				heading: 'By taxi or auto-rickshaw',
				paragraphs: [
					'Taxis and auto-rickshaws are good for door-to-door travel from Panaji, Miramar or nearby accommodation. During peak sunset hours, arrange pickup away from the most congested jetty approach if traffic officers restrict access.'
				]
			},
			{
				heading: 'The final approach',
				paragraphs: [
					'From Dona Paula Circle, the viewpoint and jetty are reached on foot. Use the checked map pin (15.4506125, 73.8029961) rather than Dona Paula Circle when planning the last stretch, and allow extra time for access checks and crowds.'
				]
			}
		],
		faqs: [
			{
				q: 'How do I reach Dona Paula View Point from Panaji?',
				a: 'Use a city bus toward Dona Paula Circle (confirm KTCL’s current service) or a taxi / auto-rickshaw for door-to-door travel. The viewpoint and jetty are then a short walk from the Circle.'
			},
			{
				q: 'How far is Dona Paula from Panjim?',
				a: 'It is a short road trip south of the city centre. Travel time depends on route and traffic; do not rely on a fixed historical figure.'
			},
			{
				q: 'Is a taxi or bus better?',
				a: 'A bus is cheaper and connects via Dona Paula Circle; a taxi or auto is more direct and easier with luggage or children. Check current fares and schedules on the day.'
			}
		],
		related: ['transport/bus-to-dona-paula', 'visit/parking', 'transport/from-miramar', 'food/jetty-cafes-snacks']
	},
	{
		category: 'transport',
		slug: 'bus-to-dona-paula',
		h1: 'Bus to Dona Paula Jetty',
		metaTitle: 'Bus to Dona Paula Jetty: Stops, Routes & Timing',
		metaDescription:
			'Bus to Dona Paula Jetty: which Panaji services run there, where to board, the Dona Paula Circle stop and the final walk to the viewpoint.',
		lead: 'A bus-focused guide to Dona Paula Jetty — which Panaji services run there, where to board, the Dona Paula Circle stop and the last walk to the viewpoint.',
		updated: '20 October 2026',
		facts: [
			['Operator', 'KTCL / Kadamba city buses'],
			['Board', 'Panaji Bus Stand / Market area'],
			['Alight', 'Dona Paula Circle'],
			['Then', 'Walk to the jetty viewpoint']
		],
		blocks: [
			{
				heading: 'Finding the right service',
				paragraphs: [
					'KTCL publishes a Panaji electric-bus information page and a route search. Use it to confirm a current service toward Dona Paula Circle, the boarding stop and the schedule.'
				],
				callout:
					'Treat any historical route announcement as a starting point, not a live timetable. Confirm the stop, current schedule and final walk before travel.'
			},
			{
				heading: 'The boarding and alighting points',
				paragraphs: [
					'From the Panaji Bus Stand or Market area, board the city service toward Dona Paula. Alight at Dona Paula Circle, then walk the remaining distance to the jetty viewpoint.'
				],
				bullets: [
					'Check the exact boarding stop on the day.',
					'Confirm the last return bus timing.',
					'Keep the map pin handy for the final walk.'
				]
			},
			{
				heading: 'Last leg on foot',
				paragraphs: [
					'The Circle is not the viewpoint itself. Follow the checked map pin for the promenade and jetty; allow time for access checks and sunset crowds.'
				]
			}
		],
		faqs: [
			{
				q: 'Which bus goes to Dona Paula Jetty?',
				a: 'City buses toward Dona Paula Circle, operated under KTCL / Kadamba. Confirm the current route and boarding stop using KTCL’s Panaji bus information before travel.'
			},
			{
				q: 'Where do I get off for Dona Paula?',
				a: 'Alight at Dona Paula Circle, then walk to the jetty viewpoint. The Circle is not the viewpoint itself — use the checked map pin for the final approach.'
			},
			{
				q: 'How do I check the bus timing?',
				a: 'Use KTCL’s route search and Panaji bus information. A historic announcement is not a timetable; confirm the schedule and last return on the day.'
			}
		],
		related: ['transport/from-panaji', 'visit/timings', 'transport/from-miramar', 'visit/parking']
	},
	{
		category: 'transport',
		slug: 'from-miramar',
		h1: 'Miramar Beach to Dona Paula',
		metaTitle: 'Miramar Beach to Dona Paula: Coastal Route',
		metaDescription:
			'Miramar Beach to Dona Paula: the coastal connection, walking and driving options, and how to combine both on one route.',
		lead: 'How to travel from Miramar Beach to Dona Paula — the short coastal connection, walking versus driving, and how to combine both stops on one route.',
		updated: '20 October 2026',
		facts: [
			['Distance', 'Short coastal hop from Panaji waterfront'],
			['Options', 'Taxi, auto, or walk/cycle for confident travellers'],
			['Combine', 'Miramar + Dona Paula on one route'],
			['Check', 'Heat, gradients, traffic']
		],
		blocks: [
			{
				heading: 'The coastal connection',
				paragraphs: [
					'Miramar sits on the Panaji waterfront, a short distance from Dona Paula. The two make a natural coastal pair: a broad beach walk at Miramar and the headland viewpoint at Dona Paula.'
				]
			},
			{
				heading: 'Getting between them',
				paragraphs: [
					'A taxi or auto-rickshaw is the simplest link. Walking or cycling is possible along parts of the corridor but is better for confident travellers outside the hottest hours, given heat, gradients and traffic.'
				],
				bullets: [
					'Use a taxi / auto for door-to-door comfort.',
					'If walking, avoid peak heat and carry water.',
					'Check current road and access conditions.'
				]
			},
			{
				heading: 'Combine on one route',
				paragraphs: [
					'Many visitors do Miramar first for a beach stretch, then continue to Dona Paula for the viewpoint and sunset. See the half-day coastal itinerary for a suggested order.'
				]
			}
		],
		faqs: [
			{
				q: 'How do I get from Miramar Beach to Dona Paula?',
				a: 'A taxi or auto-rickshaw is simplest. Walking or cycling is possible for confident travellers outside peak heat, given gradients and traffic.'
			},
			{
				q: 'Can I walk from Miramar to Dona Paula?',
				a: 'It is a coastal corridor rather than a long hike, but heat, gradients and traffic make it better for fit walkers or cyclists outside the hottest hours.'
			},
			{
				q: 'Should I visit both in one trip?',
				a: 'Yes — Miramar for a beach walk and Dona Paula for the viewpoint pair well. A half-day coastal itinerary suggests a workable order.'
			}
		],
		related: ['nearby/miramar-beach', 'itineraries/half-day-miramar', 'transport/from-panaji', 'visit/sunset']
	},
	{
		category: 'transport',
		slug: 'from-dabolim-airport',
		h1: 'Dabolim Airport to Dona Paula',
		metaTitle: 'Dabolim Airport to Dona Paula: Transfers & Route',
		metaDescription:
			'Dabolim (Goa) Airport to Dona Paula: taxi and transfer options, the Panaji midpoint, and timing tips for the road journey.',
		lead: 'Getting from Goa International Airport (Dabolim) to Dona Paula — taxi and transfer choices, the Panaji midpoint, and timing for the road journey.',
		updated: '20 October 2026',
		facts: [
			['Airport', 'Goa International Airport, Dabolim'],
			['Mode', 'Prepaid / app taxi or private transfer'],
			['Via', 'Panaji, then Dona Paula'],
			['Buffer', 'Allow extra for Panaji traffic']
		],
		blocks: [
			{
				heading: 'Road travel is the practical choice',
				paragraphs: [
					'From Dabolim, road travel is the standard option. A prepaid airport taxi, an app-based taxi where available, or a private transfer can take you toward Panaji and then Dona Paula.'
				]
			},
			{
				heading: 'Timing the journey',
				paragraphs: [
					'Build in extra time for Panaji traffic and evening congestion. Travel time depends on the exact route and conditions, so avoid tight connections.'
				],
				bullets: [
					'Pre-book or use the prepaid taxi counter.',
					'Confirm the drop point near the viewpoint.',
					'Keep the map pin for the final approach.'
				]
			}
		],
		faqs: [
			{
				q: 'How do I get from Dabolim Airport to Dona Paula?',
				a: 'By road: a prepaid airport taxi, app-based taxi or private transfer toward Panaji and then Dona Paula. Allow extra time for Panaji traffic and evening congestion.'
			},
			{
				q: 'How long is the airport transfer?',
				a: 'It depends on route and traffic. Build in a buffer rather than relying on a fixed historical time, especially in the evening.'
			},
			{
				q: 'Is there a direct public bus from the airport?',
				a: 'Road transfers via Panaji are the simplest public-facing option. Check current KTCL / city bus connections rather than assuming a direct service.'
			}
		],
		related: ['transport/from-mopa-airport', 'transport/from-panaji', 'visit/parking', 'itineraries/panaji-one-day']
	},
	{
		category: 'transport',
		slug: 'from-mopa-airport',
		h1: 'Mopa Airport to Dona Paula',
		metaTitle: 'Mopa (Manohar) Airport to Dona Paula: Route',
		metaDescription:
			'Mopa (Manohar International) Airport to Dona Paula: farther-north routing via Panaji, taxi and airport-bus options, and timing.',
		lead: 'Reaching Dona Paula from Manohar International Airport (Mopa) — the farther-north routing via Panaji, taxi and airport-bus options, and how to time it.',
		updated: '20 October 2026',
		facts: [
			['Airport', 'Manohar International Airport, Mopa'],
			['Position', 'Farther north of Panaji'],
			['Via', 'Panaji, then Dona Paula'],
			['Options', 'Taxi / airport bus toward Panaji']
		],
		blocks: [
			{
				heading: 'A longer northern approach',
				paragraphs: [
					'Mopa is farther north than Dabolim. Taxi or airport-bus connections toward Panaji are the simplest public-facing options; from Panaji, continue by city bus, taxi or auto-rickshaw toward Dona Paula.'
				]
			},
			{
				heading: 'Timing and connections',
				paragraphs: [
					'Allow more total time than from Dabolim because of the longer northern approach. Confirm the airport-bus or taxi link toward Panaji and the onward connection on the day.'
				],
				bullets: [
					'Pre-arrange the taxi for a direct trip.',
					'Or take an airport bus to Panaji, then onward.',
					'Keep buffer for traffic and connections.'
				]
			}
		],
		faqs: [
			{
				q: 'How do I reach Dona Paula from Mopa Airport?',
				a: 'Mopa is farther north. Use a taxi or the airport bus toward Panaji, then continue by city bus, taxi or auto to Dona Paula. Allow more time than from Dabolim.'
			},
			{
				q: 'Is Mopa or Dabolim closer to Dona Paula?',
				a: 'Dabolim is closer. Mopa requires a longer northern approach via Panaji, so budget extra travel time.'
			},
			{
				q: 'Can I take an airport bus to Dona Paula?',
				a: 'The airport bus typically connects toward Panaji; from there, change to a city bus, taxi or auto for Dona Paula. Confirm current services on the day.'
			}
		],
		related: ['transport/from-dabolim-airport', 'transport/from-panaji', 'itineraries/panaji-one-day', 'visit/parking']
	},
	{
		category: 'transport',
		slug: 'from-calangute-candolim',
		h1: 'Calangute & Candolim to Dona Paula',
		metaTitle: 'Calangute / Candolim to Dona Paula: North Goa Route',
		metaDescription:
			'Calangute and Candolim to Dona Paula: the north-to-south route via Panaji, taxi versus bus, and timing for North Goa visitors.',
		lead: 'For North Goa visitors: how to reach Dona Paula from Calangute and Candolim — the route via Panaji, taxi versus bus, and realistic timing.',
		updated: '20 October 2026',
		facts: [
			['Start', 'Calangute / Candolim (North Goa)'],
			['Via', 'Panaji, then south to Dona Paula'],
			['Mode', 'Taxi or bus via Panaji'],
			['Plan', 'Allow extra for North–South distance']
		],
		blocks: [
			{
				heading: 'A cross-coast trip',
				paragraphs: [
					'Calangute and Candolim are in North Goa, while Dona Paula is just south of Panaji. The practical route runs via Panaji, then south to the headland.'
				]
			},
			{
				heading: 'Taxi versus bus',
				paragraphs: [
					'A taxi is the most direct for the longer North–South distance. A bus is cheaper but involves changing via Panaji; confirm current services and timing.'
				],
				bullets: [
					'Pre-arrange a taxi for a direct trip.',
					'For buses, route via Panaji and change.',
					'Allow a comfortable buffer for distance and traffic.'
				]
			}
		],
		faqs: [
			{
				q: 'How far is Dona Paula from Calangute / Candolim?',
				a: 'They are in North Goa; Dona Paula is just south of Panaji. The route runs via Panaji, so allow extra time for the North–South distance.'
			},
			{
				q: 'Taxi or bus from North Goa?',
				a: 'A taxi is most direct for the longer distance. A bus is cheaper but changes via Panaji; confirm current services and timing.'
			},
			{
				q: 'Can I do Dona Paula as a day trip from Calangute?',
				a: 'Yes, but plan transport both ways and keep a buffer. Pair it with Panaji or Miramar rather than rushing the North–South drive.'
			}
		],
		related: ['transport/from-panaji', 'itineraries/panaji-one-day', 'nearby/miramar-beach', 'transport/from-old-goa']
	},
	{
		category: 'transport',
		slug: 'from-old-goa',
		h1: 'Old Goa to Dona Paula',
		metaTitle: 'Old Goa to Dona Paula: Heritage + Coast Route',
		metaDescription:
			'Old Goa to Dona Paula: combining the heritage district with the coast, route via Panaji, and how to sequence the day.',
		lead: 'Pairing Old Goa’s heritage with Dona Paula’s coast — the route via Panaji, and how to sequence a combined history-and-sea day.',
		updated: '20 October 2026',
		facts: [
			['Start', 'Old Goa (heritage district)'],
			['Via', 'Panaji, then Dona Paula'],
			['Theme', 'Heritage + coastal viewpoint'],
			['Sequence', 'Old Goa → Panaji → Dona Paula']
		],
		blocks: [
			{
				heading: 'Heritage then coastline',
				paragraphs: [
					'Old Goa’s churches and monuments sit inland north-east of Panaji. A natural sequence is Old Goa in the morning, Panaji’s old quarter, then Dona Paula for the late-day coast and sunset.'
				]
			},
			{
				heading: 'Routing via Panaji',
				paragraphs: [
					'Travel from Old Goa toward Panaji, then continue south to Dona Paula by bus, taxi or auto. Confirm current connections and keep a buffer between stops.'
				],
				bullets: [
					'Start early to fit both areas.',
					'Use Panaji as the midpoint.',
					'End at Dona Paula for sunset if weather allows.'
				]
			}
		],
		faqs: [
			{
				q: 'How do I combine Old Goa and Dona Paula?',
				a: 'Route via Panaji: Old Goa in the morning, Panaji’s old quarter, then Dona Paula for the coast and sunset. Keep a buffer between stops.'
			},
			{
				q: 'Is there a direct link from Old Goa to Dona Paula?',
				a: 'Not simply — the practical route goes via Panaji. Confirm current bus or taxi connections on the day.'
			},
			{
				q: 'What is the best order for the day?',
				a: 'Old Goa first (cooler morning), Panaji heritage next, Dona Paula last for the late-day viewpoint. See the Panaji one-day itinerary.'
			}
		],
		related: ['nearby/panaji-heritage', 'itineraries/panaji-one-day', 'transport/from-panaji', 'history/name-and-legend']
	}
];
