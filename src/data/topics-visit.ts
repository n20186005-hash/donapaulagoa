import type { Topic } from './topics-types';

/** Plan-your-visit topics (9). */
export const VISIT_TOPICS: Topic[] = [
	{
		category: 'visit',
		slug: 'timings',
		h1: 'Dona Paula View Point Timings',
		metaTitle: 'Dona Paula View Point Timings & Opening Hours',
		metaDescription:
			'Dona Paula View Point timings: what Google Maps listed on 20 October 2026, why that snapshot is not a guarantee, and how to confirm current access before you travel.',
		lead: 'A practical look at Dona Paula View Point timings — what a public map listing showed, why it is not proof of jetty ticketing or walking access, and how to confirm the current arrangement before you go.',
		updated: '20 October 2026',
		facts: [
			['Maps hours snapshot', '08:00–22:00 (all seven days, 20 Oct 2026)'],
			['Status', 'Public viewpoint; not a ticketed gate guarantee'],
			['Verification', 'Google Maps listing, 20 October 2026'],
			['Reconfirm', 'On-site signs and Goa Tourism before travel']
		],
		blocks: [
			{
				heading: 'What a map listing showed',
				paragraphs: [
					'When checked on 20 October 2026, the public Google Maps listing for Dona Paula View Point displayed 08:00–22:00 on all seven days. That is a useful planning signal, but it describes a commonly listed visiting window, not a confirmed ticket-office schedule.'
				],
				callout:
					'A map hours snapshot is not proof of jetty ticketing hours, unrestricted walking access, holiday opening or water-activity operation. Confirm current arrangements locally.'
			},
			{
				heading: 'Why timings can change',
				paragraphs: [
					'The Dona Paula headland mixes a public viewing promenade with managed jetty and institutional areas. Construction, crowd control, weather and official events can all shift what is open at a given moment.',
					'Local media reported further redevelopment planning in July 2026. Treat any facility as subject to change until you see current on-site information.'
				],
				bullets: [
					'Public holidays and festival periods may alter crowd and access rules.',
					'Monsoon weather can close exposed viewing areas or restrict the shoreline.',
					'Jetty and water-activity operation depends on permissions and daily conditions.'
				]
			},
			{
				heading: 'How to confirm before you travel',
				paragraphs: [
					'Before leaving, check the current Google Maps status for the exact pin, read any on-site signage on arrival, and follow Goa Tourism or local authority updates for closures.',
					'If you are travelling for a specific facility (toilets, kiosks, boating), do not assume it is operating from a historical description.'
				]
			}
		],
		faqs: [
			{
				q: 'What time does Dona Paula View Point open?',
				a: 'A Google Maps listing showed 08:00–22:00 daily when checked on 20 October 2026. This is a snapshot, not a guaranteed ticket-office or access timetable. Confirm current arrangements on-site or through Goa Tourism before travel.'
			},
			{
				q: 'Is Dona Paula open on Sundays and public holidays?',
				a: 'The same listing showed all seven days. Holiday crowds and any special event control can still affect access, so reconfirm if your visit depends on a specific facility.'
			},
			{
				q: 'What is the best time of day to arrive?',
				a: 'Late afternoon is popular for the west-facing light, but arrive earlier if you prefer quieter viewing. Check the current sunset time for your travel date and leave time for the return journey.'
			},
			{
				q: 'Are the timings the same as the jetty boat timings?',
				a: 'Not necessarily. Viewing access and any water-activity operation follow different rules. Do not assume boat or activity hours match the publicly listed viewing window.'
			}
		],
		related: ['visit/entry-fee', 'visit/parking', 'visit/sunset', 'transport/from-panaji']
	},
	{
		category: 'visit',
		slug: 'entry-fee',
		h1: 'Dona Paula Jetty Entry Fee',
		metaTitle: 'Dona Paula Jetty Entry Fee & Charges',
		metaDescription:
			'Dona Paula Jetty entry fee: what a Goa Tourism package page listed, why it is a reference not a full tariff, and how to confirm current prices and exemptions.',
		lead: 'A clear, source-aware explanation of the Dona Paula Jetty entry fee — what an official tourism package page listed, where that information stops, and how to confirm the current charge before paying.',
		updated: '20 October 2026',
		facts: [
			['Package reference', '₹50 listed for Dona Paula Jetty (GTDC, 20 Oct 2026)'],
			['Nature of figure', 'Excluded extra in a tour package, not a full gate tariff'],
			['Confirm', 'At the entrance / Goa Tourism'],
			['Free assumption', 'Do not assume entry is free']
		],
		blocks: [
			{
				heading: 'What the official reference showed',
				paragraphs: [
					'Goa Tourism Development Corporation’s Southern Gateway package page listed ₹50 for Dona Paula Jetty as an excluded extra when checked on 20 October 2026. That is a real public reference, but it is tied to a package context.'
				],
				callout:
					'This ₹50 is a package reference, not a complete current gate tariff. Confirm adult and child prices, resident exemptions and exactly what the ticket covers before paying.'
			},
			{
				heading: 'Why the figure is not the whole story',
				paragraphs: [
					'The headland combines a public viewing area with managed jetty facilities. A single package line cannot prove that every visitor pays the same amount, or that the same rule applies to residents, children, students or groups.',
					'Charges, exemptions and what is included can change. On-site signage and official counters are the only reliable confirmation for the day you visit.'
				]
			},
			{
				heading: 'How to pay and confirm',
				paragraphs: [
					'Ask at the entrance or an official tourism counter for the current rate and what it covers. Keep your receipt and check whether it includes the promenade, jetty access, parking or any activity.',
					'If a vendor quotes a price that differs from an official sign, rely on the official source and avoid informal payments you cannot verify.'
				]
			}
		],
		faqs: [
			{
				q: 'How much is the Dona Paula Jetty entry fee?',
				a: 'GTDC’s Southern Gateway package page listed ₹50 for Dona Paula Jetty as an excluded extra when checked on 20 October 2026. Treat this as a planning reference, not a complete gate tariff. Confirm the current adult and child price and what it covers at the entrance.'
			},
			{
				q: 'Is Dona Paula View Point free to visit?',
				a: 'Do not assume entry is free. A public tourism reference lists a jetty charge, but the exact current rule, exemptions and access boundaries need confirmation at the entrance or through Goa Tourism.'
			},
			{
				q: 'Are children or Goa residents exempt?',
				a: 'A package reference does not confirm exemptions. Ask at the official counter about child, student, resident or group rates for the day of your visit.'
			},
			{
				q: 'Does the fee cover parking or boating?',
				a: 'Not necessarily. Check whether any ticket includes the promenade, jetty access, parking or an activity. These are separate considerations and may follow different charges.'
			}
		],
		related: ['visit/timings', 'visit/parking', 'visit/viewpoint-vs-beach', 'nearby/goa-science-centre']
	},
	{
		category: 'visit',
		slug: 'sunset',
		h1: 'Dona Paula Sunset Point',
		metaTitle: 'Dona Paula Sunset Point: Best Time & Photo Tips',
		metaDescription:
			'Dona Paula sunset point guide: west-facing viewing, the best planning window, weather factors and how to pair the sunset with dinner and the return trip.',
		lead: 'Everything you need to plan a Dona Paula sunset — the headland’s west-facing orientation, how to time your arrival, weather factors and how to connect the view with dinner and the journey back.',
		updated: '20 October 2026',
		facts: [
			['Orientation', 'West-facing headland over the Arabian Sea'],
			['Best planning', 'Arrive before the listed sunset time'],
			['Crowds', 'Concentrate around golden hour'],
			['Pair with', 'Dinner / drinks nearby, then return transport']
		],
		blocks: [
			{
				heading: 'Why the sunset works here',
				paragraphs: [
					'Dona Paula sits on a headland with a west-facing outlook over the Arabian Sea at the entrance to Goa’s harbour. That orientation is what makes late afternoon the popular window.'
				]
			},
			{
				heading: 'Timing your arrival',
				paragraphs: [
					'Check the current sunset time for your travel date rather than guessing. Arriving 30–45 minutes earlier gives you a quieter look at the horizon, time for photographs and a place to stand before the main crowd forms.'
				],
				bullets: [
					'Golden hour before sunset is good for long horizons and the promenade.',
					'Cloud, haze and monsoon weather change the light quickly.',
					'Leave buffer time for the return trip in darker conditions.'
				]
			},
			{
				heading: 'Weather and safety',
				paragraphs: [
					'Stay behind railings on exposed edges; surfaces can be slippery, especially in monsoon weather. Follow on-site warnings and official advisories.',
					'After the view, plan dinner or drinks at a nearby café or restaurant and pre-arrange transport, because the jetty approach can get congested around sunset.'
				],
				callout:
					'A sunset plan should include the return journey. Arrange pickup away from the most congested jetty approach if traffic officers restrict access.'
			}
		],
		faqs: [
			{
				q: 'Is Dona Paula good for sunset?',
				a: 'Yes — the west-facing headland over the Arabian Sea makes late afternoon the popular window. Arrive before the current sunset time for a quieter view and better photographs.'
			},
			{
				q: 'What time should I reach for sunset?',
				a: 'Check the sunset time for your date and arrive 30–45 minutes earlier. This gives time for the viewpoint, photos and a standing spot before the crowd builds.'
			},
			{
				q: 'Can I watch sunset and then have dinner?',
				a: 'Yes. Pair the view with a nearby café or restaurant, then pre-arrange return transport, because the jetty approach can be busy around sunset.'
			},
			{
				q: 'Is it safe to stay for sunset in monsoon?',
				a: 'Use caution. Exposed edges get slippery and sea conditions turn rough. Stay behind railings, follow warnings, and keep the return trip in mind as light fades.'
			}
		],
		related: ['itineraries/sunset-evening', 'visit/timings', 'food/sunset-dining-drinks', 'visit/photo-spots']
	},
	{
		category: 'visit',
		slug: 'parking',
		h1: 'Dona Paula View Point Parking',
		metaTitle: 'Dona Paula View Point Parking & Where to Park',
		metaDescription:
			'Dona Paula View Point parking: what the 2023 redevelopment notice described, how to reach the viewpoint on foot, and how to confirm current parking and fees.',
		lead: 'Practical parking guidance for Dona Paula View Point — what a government redevelopment notice described, how the final walk to the jetty works, and how to confirm today’s parking and charges.',
		updated: '20 October 2026',
		facts: [
			['Redevelopment note', 'Parking described near NIO Circle (Feb 2023)'],
			['Type', 'Public / managed parking, not guaranteed space'],
			['Final approach', 'Short walk from parking to the jetty viewpoint'],
			['Confirm', 'On-site signs and traffic directions']
		],
		blocks: [
			{
				heading: 'What the redevelopment described',
				paragraphs: [
					'The Government of Goa’s February 2023 coastal-circuit redevelopment announcement described parking support near NIO Circle as part of upgrades around the jetty zone.'
				],
				callout:
					'That 2023 notice is a historical capacity description. It does not guarantee a space, today’s parking fee or vehicle access to the jetty on the day you visit.'
			},
			{
				heading: 'Planning the final walk',
				paragraphs: [
					'From the parking area, the viewpoint and jetty are reached on foot. Allow extra time for access checks, queues and your own pace, especially at sunset when the approach gets busy.'
				],
				bullets: [
					'Follow current road signs and parking instructions.',
					'Do not rely on curbside parking near the jetty.',
					'Ask about disabled or drop-off access before travelling if needed.'
				]
			},
			{
				heading: 'Confirming on the day',
				paragraphs: [
					'Parking rules, fees and access can change with construction or events. Check on-site signage and local directions, and keep valuables with you.'
				]
			}
		],
		faqs: [
			{
				q: 'Where can I park at Dona Paula View Point?',
				a: 'A 2023 government redevelopment notice described parking near NIO Circle. That historical note does not guarantee a space, today’s fee or vehicle access to the jetty. Follow current signs and on-site directions.'
			},
			{
				q: 'Is there parking right next to the jetty?',
				a: 'Vehicle access to the jetty itself is not guaranteed. Expect a short walk from the parking area to the viewpoint, with extra time for access checks and crowds.'
			},
			{
				q: 'How much does parking cost?',
				a: 'Confirm the current charge on-site. Do not assume a fixed rate from a historical notice; fees and rules can change.'
			},
			{
				q: 'Can I be dropped off near the viewpoint?',
				a: 'Drop-off depends on current traffic control. Ask about a continuous step-free route, gradients and assistance before travelling if mobility is a concern.'
			}
		],
		related: ['visit/entry-fee', 'visit/accessibility', 'transport/from-panaji', 'visit/timings']
	},
	{
		category: 'visit',
		slug: 'viewpoint-vs-beach',
		h1: 'Dona Paula View Point vs Beach',
		metaTitle: 'Dona Paula View Point vs Beach: What’s the Difference?',
		metaDescription:
			'Dona Paula View Point vs the beach: how the headland viewpoint differs from a swimming beach, where each is, and which suits your plan.',
		lead: 'A clear comparison of Dona Paula View Point and a beach setting — what each offers, where they are, and how to decide which to include in your visit.',
		updated: '20 October 2026',
		facts: [
			['View Point', 'Headland promenade + jetty, sea-view focus'],
			['Beach', 'Sandy shore, e.g. Miramar, for walking/swimming checks'],
			['Same area', 'Dona Paula is also the wider neighbourhood'],
			['Choose by', 'Views vs shore activity']
		],
		blocks: [
			{
				heading: 'What the View Point is',
				paragraphs: [
					'Dona Paula View Point is the headland promenade and jetty most visitors mean by “Dona Paula” — a sea-viewing and photography spot at the entrance to Goa’s harbour, not a broad sandy beach.'
				]
			},
			{
				heading: 'How it differs from a beach',
				paragraphs: [
					'Beaches such as Miramar offer a sandy shore for walking and a different kind of visit. Dona Paula is better understood as a viewpoint and jetty area; safe swimming is not something this guide confirms here.'
				],
				bullets: [
					'View Point: horizons, jetty, photography, sunset.',
					'Beach (e.g. Miramar): sandy shore, longer walks, family space.',
					'Choose both only if your route connects them.'
				]
			},
			{
				heading: 'Which to pick',
				paragraphs: [
					'If your goal is the viewpoint, use the Dona Paula map pin rather than Dona Paula Circle when planning the final approach. If you want beach time, pair the viewpoint with Miramar a short distance away.'
				]
			}
		],
		faqs: [
			{
				q: 'Is Dona Paula View Point a beach?',
				a: 'No — it is a headland promenade and jetty with sea views, not a broad sandy swimming beach. Nearby Miramar Beach is the better choice for a shore walk.'
			},
			{
				q: 'Can you swim at Dona Paula?',
				a: 'This guide treats Dona Paula as a viewpoint and jetty visit and does not confirm safe swimming, water sports or boat operations. Follow lifeguards, warning signs and official restrictions.'
			},
			{
				q: 'Should I visit the View Point or Miramar Beach?',
				a: 'For horizons and sunset, choose the View Point. For a sandy shore walk, choose Miramar. They can be combined on a single coastal route.'
			}
		],
		related: ['nearby/miramar-beach', 'visit/sunset', 'visit/entry-fee', 'itineraries/half-day-miramar']
	},
	{
		category: 'visit',
		slug: 'monsoon',
		h1: 'Dona Paula in Monsoon',
		metaTitle: 'Visiting Dona Paula in Monsoon: Safety & Tips',
		metaDescription:
			'Dona Paula in monsoon: rough seas, slippery surfaces and access changes, plus safer planning tips for the June–September southwest monsoon.',
		lead: 'How the southwest monsoon changes a Dona Paula visit — rough seas, slippery edges and possible access limits — with safer planning tips for June to September.',
		updated: '20 October 2026',
		facts: [
			['Season', 'Southwest monsoon, roughly Jun–Sep'],
			['Sea state', 'Rough surf, strong currents — no swimming'],
			['Surfaces', 'Slippery when wet'],
			['Plan', 'Flexible; follow local warnings']
		],
		blocks: [
			{
				heading: 'What monsoon brings',
				paragraphs: [
					'GTDC describes June–September as the southwest monsoon season in Goa. At Dona Paula this means heavy, sustained rain and rough seas rather than calm viewing.'
				],
				callout:
					'Sea conditions can change daily. Never infer that rocks or water are safe from the season alone; follow local safety signage and official advisories.'
			},
			{
				heading: 'Practical precautions',
				paragraphs: [
					'Exposed viewing edges get slippery and the shoreline turns dangerous. Keep children and pets away from the water edge, wear secure footwear, and carry rain protection.'
				],
				bullets: [
					'Stay behind railings at all times.',
					'Avoid the shoreline and any water activity.',
					'Check current weather and local restrictions before leaving.'
				]
			},
			{
				heading: 'When it still works',
				paragraphs: [
					'The green headland and dramatic clouds can be photogenic, and crowds are thinner. Keep plans flexible and prioritise safety over a specific photo.'
				]
			}
		],
		faqs: [
			{
				q: 'Is Dona Paula open in monsoon?',
				a: 'The viewpoint area can remain accessible, but rough seas, rain and access control can change what is open. Confirm current arrangements and avoid the shoreline.'
			},
			{
				q: 'Is it safe during the southwest monsoon?',
				a: 'Use caution: exposed edges are slippery and the sea is rough with strong currents. Stay behind railings, follow warnings, and do not enter the water.'
			},
			{
				q: 'Can I still take photos in monsoon?',
				a: 'Yes, the green headland and cloud cover can be dramatic, but prioritise safety and flexible planning over a specific shot.'
			}
		],
		related: ['visit/timings', 'itineraries/rainy-day', 'nearby/goa-science-centre', 'visit/with-kids']
	},
	{
		category: 'visit',
		slug: 'with-kids',
		h1: 'Dona Paula with Kids',
		metaTitle: 'Dona Paula with Kids: Family Visit Tips',
		metaDescription:
			'Dona Paula with kids: gentle pacing, shade and facility checks, safety at the sea edge, and how to pair the visit with family-friendly stops nearby.',
		lead: 'A family-focused plan for Dona Paula with kids — pacing, shade and facility checks, safety at the water edge, and nearby stops that work well with children.',
		updated: '20 October 2026',
		facts: [
			['Pace', 'Gentle; 45–60 min planning allowance'],
			['Shade', 'Limited on exposed viewing areas'],
			['Safety', 'Stay behind railings; no water edge'],
			['Pair with', 'Miramar, Science Centre']
		],
		blocks: [
			{
				heading: 'Keep the pace gentle',
				paragraphs: [
					'Allow about 45–60 minutes for views and photographs, with extra time for breaks. Carry drinking water and sun protection; shade is limited on exposed viewing areas.'
				]
			},
			{
				heading: 'Facility and safety checks',
				paragraphs: [
					'Before arrival, check current toilet availability, water points and pram or wheelchair access. Keep children away from the sea edge and behind railings at all times.'
				],
				bullets: [
					'Confirm toilets and shade before you rely on them.',
					'Use a continuous step-free route check if needed.',
					'Plan a nearby café or restaurant break.'
				]
			},
			{
				heading: 'Pair with family stops',
				paragraphs: [
					'Miramar Beach and the Goa Science Centre near Miramar are logical family additions. Check each one’s separate opening and entry arrangements before adding them.'
				]
			}
		],
		faqs: [
			{
				q: 'Is Dona Paula suitable for young children?',
				a: 'Yes, as a short viewpoint visit with a gentle pace. Keep children behind railings, carry water and sun protection, and check toilet and shade availability beforehand.'
			},
			{
				q: 'Are there toilets and food for families?',
				a: 'Facilities can vary by opening hours. Check current toilet and food options on-site rather than assuming they are operating from a historical description.'
			},
			{
				q: 'What can we combine with Dona Paula for kids?',
				a: 'Miramar Beach and the Goa Science Centre near Miramar are good family stops, each with their own opening and entry arrangements to confirm.'
			}
		],
		related: ['visit/accessibility', 'nearby/miramar-beach', 'nearby/goa-science-centre', 'itineraries/family-science-centre']
	},
	{
		category: 'visit',
		slug: 'accessibility',
		h1: 'Dona Paula Wheelchair Access',
		metaTitle: 'Dona Paula Wheelchair & Accessibility Guide',
		metaDescription:
			'Dona Paula wheelchair access: what the 2023 paving upgrade means, why it is not proof of a step-free route, and how to check gradients and assistance.',
		lead: 'An honest accessibility note for Dona Paula — what the 2023 redevelopment included, why paving alone is not proof of a continuous step-free route, and how to check gradients and assistance.',
		updated: '20 October 2026',
		facts: [
			['2023 works', 'Paving, lighting, railings, kiosk areas'],
			['Not proven', 'Continuous step-free route'],
			['Ask about', 'Gradients, steps, drop-off, assistance'],
			['Keep short', 'If access or heat is hard']
		],
		blocks: [
			{
				heading: 'What the redevelopment included',
				paragraphs: [
					'The 2023 government tourism project upgraded paving, lighting, railings and kiosk areas around the jetty zone. Improved surfaces help, but they are not proof of a fully continuous accessible route.'
				],
				callout:
					'Ask about current gradients, steps, entry arrangements and assistance before travelling with a wheelchair, pram or reduced mobility. Paving alone does not establish accessibility.'
			},
			{
				heading: 'What to check beforehand',
				paragraphs: [
					'Contact or check on arrival for a step-free path from parking to the viewpoint, drop-off options, toilet accessibility and any assistance available.'
				],
				bullets: [
					'Confirm the route is continuous, not just paved in sections.',
					'Ask about a safe drop-off point.',
					'Plan a shorter visit if heat or access is difficult.'
				]
			}
		],
		faqs: [
			{
				q: 'Is Dona Paula View Point wheelchair accessible?',
				a: 'The 2023 redevelopment improved paving and lighting, but that is not proof of a continuous step-free route. Ask about gradients, steps, drop-off and assistance before travelling.'
			},
			{
				q: 'Can I take a pram to the viewpoint?',
				a: 'Improved surfaces help, yet check the actual route and any steps on the day. Keep the visit short if access or heat is difficult.'
			},
			{
				q: 'Where can I be dropped off?',
				a: 'Drop-off depends on current traffic control. Confirm a continuous step-free route and assistance options before you travel.'
			}
		],
		related: ['visit/with-kids', 'visit/parking', 'visit/entry-fee', 'nearby/goa-science-centre']
	},
	{
		category: 'visit',
		slug: 'photo-spots',
		h1: 'Dona Paula Photography Spots',
		metaTitle: 'Dona Paula Photography Spots & Tips',
		metaDescription:
			'Dona Paula photography spots: where to frame the harbour mouth and jetty, best light, and respectful shooting limits near the Governor’s estate.',
		lead: 'A photographer’s plan for Dona Paula — the main viewpoints and jetty framing, the best light through the day, and where shooting is restricted.',
		updated: '20 October 2026',
		facts: [
			['Main frame', 'Arabian Sea horizon + harbour mouth'],
			['Best light', 'Golden hour before sunset, early haze'],
			['Restricted', 'Governor’s estate / institutional land'],
			['Gear tip', 'Polariser cuts water glare']
		],
		blocks: [
			{
				heading: 'Where to point the camera',
				paragraphs: [
					'The defining frame is the open Arabian Sea horizon at the harbour entrance, with the renovated jetty as foreground. The promenade and railings give several standing angles.'
				]
			},
			{
				heading: 'Light and timing',
				paragraphs: [
					'Favour the golden hour before sunset or early haze for long horizons. The monsoon brings dramatic cloud and rough seas but also wet, slippery edges.'
				],
				bullets: [
					'A polariser helps cut glare on the water.',
					'Arrive earlier for a quieter frame.',
					'Watch for spray and rain on the lens in monsoon.'
				]
			},
			{
				heading: 'Shooting limits',
				paragraphs: [
					'The nearby Governor’s estate and institutional land have controlled access. Keep drones and commercial shoots compliant with local security restrictions, and respect restricted areas.'
				]
			}
		],
		faqs: [
			{
				q: 'Where is the best photo spot at Dona Paula?',
				a: 'The headland promenade and jetty foreground against the Arabian Sea horizon are the classic frames. Arrive before sunset for softer light and fewer people.'
			},
			{
				q: 'Can I fly a drone at Dona Paula?',
				a: 'Local security restrictions may apply, especially near the Governor’s estate. Keep drones and commercial shoots compliant with current rules.'
			},
			{
				q: 'When is the light best for photos?',
				a: 'Golden hour before sunset and early haze are ideal. Monsoon gives dramatic skies but slippery, unsafe edges — prioritise safety.'
			}
		],
		related: ['visit/sunset', 'itineraries/one-hour', 'nearby/vainguinim-beach', 'history/image-of-india-statue']
	}
];
