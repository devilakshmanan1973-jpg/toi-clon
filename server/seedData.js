import crypto from 'node:crypto';

export function slugify(text) {
  return String(text || '')
    .toLowerCase()
    .replace(/['’"]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 90);
}

export const EDITIONS = [
  { code: 'IN', label: 'India (IN)', city: 'Chennai', lat: 13.0827, lon: 80.2707, fallbackTemp: 25.2 },
  { code: 'US', label: 'United States (US)', city: 'New York', lat: 40.7128, lon: -74.006, fallbackTemp: 8.4 },
  { code: 'UK', label: 'United Kingdom (UK)', city: 'London', lat: 51.5074, lon: -0.1278, fallbackTemp: 10.1 },
  { code: 'GCC', label: 'Middle East (GCC)', city: 'Dubai', lat: 25.2048, lon: 55.2708, fallbackTemp: 25.6 },
];

export const LANGUAGES = [
  'English',
  'हिन्दी',
  'मराठी',
  'ಕನ್ನಡ',
  'தமிழ்',
  'বাংলা',
  'മലയാളം',
  'తెలుగు',
  'ગુજરાતી',
];

export const IN_THE_NEWS_ITEMS = [
  { label: 'Winter Parliament', slug: 'india' },
  { label: 'Mobility Summit', slug: 'auto' },
  { label: 'Sports Honours', slug: 'sports' },
  { label: 'Clean Energy Pact', slug: 'business' },
  { label: 'Tech & AI Forum', slug: 'tech' },
  { label: 'Education Conclave', slug: 'education' },
  { label: 'IND vs SA Live', slug: 'cricket' },
];

export const NAV_LEFT_RAILS = {
  city: {
    leftTitle: 'METRO CITIES',
    leftLinks: ['Mumbai', 'Delhi', 'Bengaluru', 'Hyderabad', 'Kolkata', 'Chennai'],
    rightTitle: 'OTHER CITIES',
    rightLinks: [
      'City', 'Crime News', 'Flight Price Tracker', 'Agra', 'Agartala', 'Ahmedabad', 'Ajmer',
      'Amaravati', 'Amritsar', 'Bareilly', 'Bhubaneswar', 'Bhopal', 'Chandigarh',
      'Chhatrapati Sambhajinagar', 'Coimbatore', 'Cuttack', 'Dehradun', 'Erode', 'Faridabad',
      'Ghaziabad', 'Goa', 'Gurgaon', 'Guwahati', 'Hubballi', 'Imphal', 'Indore', 'Itanagar',
      'Jaipur', 'Jammu', 'Jamshedpur', 'Jodhpur', 'Kanpur', 'Kochi', 'Kohima', 'Kolhapur',
      'Kozhikode', 'Ludhiana', 'Lucknow', 'Madurai', 'Mangaluru', 'Meerut', 'Mumbai Region',
      'Mysuru', 'Nagpur', 'Nashik', 'Navi Mumbai', 'Noida', 'Patna', 'Prayagraj', 'Puducherry',
      'Pune', 'Raipur', 'Rajkot', 'Ranchi', 'Thane', 'Salem', 'Shillong', 'Shimla',
      'Srinagar', 'Surat', 'Trichy', 'Thiruvananthapuram', 'Udaipur', 'Vadodara', 'Varanasi',
      'Vijayawada', 'Visakhapatnam', 'Photos', 'Web Stories',
    ],
  },
  india: {
    links: [
      'Featured', 'Gadgets Now', 'Urban Safety', 'Maharashtra', 'Delhi', 'Karnataka',
      'Telangana', 'West Bengal', 'Tamil Nadu', 'Andhra Pradesh', 'Discussion Forums',
      'Uttar Pradesh', 'Gujarat', 'Rajasthan', 'Punjab', 'Odisha', 'Madhya Pradesh',
      'Haryana', 'Tripura', 'Uttarakhand', 'Bihar', 'Kerala', 'Assam', 'Arunachal Pradesh',
      'Manipur', 'Chhattisgarh', 'Jammu Kashmir', 'Nagaland', 'Jharkhand', 'Meghalaya',
      'Himachal Pradesh', 'Web Stories', 'Digital Arrest', 'Policy Watch', 'Civic Reforms',
      'Mindfulness Hub', 'Heritage Trails', 'Regional Festivals',
    ],
  },
  world: {
    columns: 1,
    links: [
      'World', 'Times Evoke', 'US Midterm Elections', 'US', 'Pakistan', 'South Asia',
      'UK', 'Europe', 'China', 'Middle East', 'US Streamers', 'Rest of World',
      'Mad, Mad World', 'Discussion Forums', 'Videos',
    ],
  },
  business: {
    columns: 2,
    links: [
      'Business', 'Budget 2026', 'Mutual Funds', 'Infrastructure', 'Gold Rates Today',
      'Silver Rates Today', 'Platinum Rates Today', 'Petrol Price', 'Diesel Price',
      'CNG Price', 'LPG Price', 'Financial Literacy', "Don't Get Scammed",
      'India Business', 'Financial Calculators', 'International Business',
      'Cybersecurity', 'IFSC Code', 'Videos', 'Financial Literacy Summit', 'Economy',
    ],
  },
  tech: {
    columns: 1,
    links: [
      'Technology', 'Tech Tips', 'Tech News', 'Mobile & Tabs', 'Hack of Day',
      'AI News', 'Gaming', 'Wearables', 'Social', 'Audio', 'Reviews',
      'Laptops & PC', 'Appliances', 'Gadgets', 'Videos',
    ],
  },
  cricket: {
    columns: 0,
    links: [],
  },
  sports: {
    columns: 2,
    links: [
      'Sports', 'Cricket', 'IND Vs NZ', 'Live Cricket Score', 'International Sports',
      'Football', 'Tennis', 'NFL', 'NBA', 'TONI Sports Honours', 'NHL', 'MLB',
      'MMA', 'Esports', 'IND Vs AFG', 'IND Vs WI', 'Discussion Forums', 'WWE',
      'WPL', 'Ashes', 'Formula E', 'NFL Schedule', 'F1', 'Saudi Football',
      'Badminton', 'Hockey', 'Videos', 'Racing', 'Athletics', 'Wrestling',
      'Shooting', 'Boxing', 'Chess', 'IND vs SA', 'College Football', 'MLC',
      'T20 World Cup', 'T20 World Cup Schedule', 'T20 World Cup Points Table',
      'IPL 2026', 'IPL Schedule', 'IPL Points Table 2026', 'IPL Live Score',
      'IPL Orange Cap 2026', 'IPL Purple Cap 2026', 'CWG 2026',
      "Women's T20 WC 2026", 'FIFA 2026', 'Asian Para Games 2026',
      "Asian Games Men's T20", "Asian Games Women's T20",
    ],
  },
  entertainment: {
    columns: 2,
    links: [
      'Entertainment', 'Hindi', 'English', 'Tamil', 'Telugu', 'Malayalam',
      'Kannada', 'Bengali', 'Punjabi', 'Marathi', 'Bhojpuri', 'Gujarati',
      'Movie Reviews', 'Music', 'Photos', 'Videos',
    ],
  },
  tv: {
    columns: 1,
    links: [
      'TV', 'TV News', 'Photos', 'Videos', 'Hindi', 'English',
      'Tamil', 'Telugu', 'Malayalam', 'Kannada', 'Marathi', 'Bengali',
    ],
  },
  more: [
    'TONI Women', 'Astro', 'Education', 'Life & Style', 'Web Series', 'Times Evoke',
    'Photos', 'Blogs', 'Economy', 'TONI Exclusive', 'Discussion Forums',
    'Celebrations', 'TONI Games', 'Festival Specials', 'Cultural Calendar',
  ],
};

function makeStory(category, idx, title, synopsis, opts = {}) {
  const slugBase = slugify(title);
  const id = opts.id || `${category}-${idx}-${crypto.createHash('md5').update(title).digest('hex').slice(0, 6)}`;
  const sub = opts.subCategory || category;
  const paragraphs = opts.body || [
    synopsis || `${title} — Editorial correspondents and policy analysts tracked the latest developments across regional desks today.`,
    `Officials and industry stakeholders reviewing the ${sub.replace(/-/g, ' ')} briefing noted that coordinated execution timelines and transparent benchmarks remain central to the rollout over the next two quarters.`,
    `Detailed filings, stakeholder statements, and follow-up regional dispatches are updated continuously on the Times of New India live desk as verified data arrives.`,
  ];
  return {
    id,
    slug: `${slugBase}-${id.slice(-6)}`,
    category,
    sub_category: sub,
    title,
    synopsis: synopsis || paragraphs[0],
    body_json: JSON.stringify(paragraphs),
    image_url: opts.image || '/images/hero-civic-dome.jpg',
    badge_type: opts.badgeType || null,
    badge_text: opts.badgeText || null,
    author: opts.author || 'TONI National Bureau',
    city: opts.city || null,
    edition: opts.edition || 'IN',
    published_at: opts.publishedAt || new Date(Date.now() - idx * 1800 * 1000).toISOString(),
    source_type: 'seed',
    source_url: null,
    is_breaking: opts.isBreaking ? 1 : 0,
    is_lead: opts.isLead ? 1 : 0,
  };
}

export const SEED_ARTICLES = [
  // TOP / INDIA HERO
  makeStory('top', 1, 'Apex court observes 10% economic quota must fit within existing 50% general pool', 'Constitutional bench examines state compliance timelines and general-pool reservation caps during marathon oral hearings.', {
    id: 'lead-1',
    image: '/images/hero-civic-dome.jpg',
    badgeType: 'video',
    badgeText: '06:01',
    isLead: 1,
    isBreaking: 1,
    subCategory: 'Supreme Court',
  }),
  makeStory('top', 2, 'Updated: Parliament committee proposes unified framework for state urban transit boards', 'Cross-party panel recommends interoperable smartcards and shared fare-clearing across metro and suburban bus networks.', {
    id: 'lead-2',
    image: '/images/thumb-aviation.jpg',
    badgeType: 'video',
    badgeText: '04:18',
    isLead: 1,
    subCategory: 'Parliament',
  }),
  makeStory('top', 3, 'Coalition talks hit turbulence as key regional partner shifts alignment', 'Senior negotiators met late into the evening as cabinet portfolios and legislative timelines were renegotiated.', {
    id: 'c1',
    image: '/images/thumb-diplomacy.jpg',
    badgeType: 'video',
    badgeText: '02:15',
    subCategory: 'Politics',
  }),
  makeStory('top', 4, 'Precious metals pull back sharply from peaks: Are bullion allocations still safe?', 'A swift correction in gold and silver futures has prompted retail portfolios to reassess hedging ratios.', {
    id: 'c2',
    image: '/images/thumb-bullion.jpg',
    badgeType: 'plus',
    subCategory: 'Markets',
  }),
  makeStory('top', 5, 'Three audit whistleblowers awarded record payout after $1bn tax settlement', 'In a landmark compliance ruling, regulators finalized restitution payments tied to multi-year filings.', {
    id: 'c3',
    image: '/images/thumb-diplomacy.jpg',
    badgeType: 'video',
    badgeText: '04:17',
    subCategory: 'World',
  }),
  makeStory('top', 6, '“Remain vigilant”: Foreign ministry updates regional aviation and transit advisory', 'Airlines operating western corridor routes adjusted flight paths following updated civil aviation guidance.', {
    id: 'c4',
    image: '/images/thumb-aviation.jpg',
    badgeType: 'video',
    badgeText: '01:51',
    subCategory: 'Aviation',
  }),
  makeStory('top', 7, 'Sports federation election heats up as state associations file joint nominations', 'With 26 state units submitting verified delegate rolls, campaigning enters its final week.', {
    id: 'c5',
    image: '/images/thumb-cricket.jpg',
    badgeType: 'video',
    badgeText: '03:04',
    subCategory: 'Sports',
  }),
  makeStory('top', 8, '10 timeless botanical names inspired by regional literature and heritage', 'Parents looking for concise, meaningful names are turning toward classic archival lexicons.', {
    id: 'c6',
    image: '/images/thumb-lifestyle-wellness.jpg',
    badgeType: 'gallery',
    subCategory: 'Lifestyle',
  }),
  makeStory('top', 9, 'IND vs SA Live: Opening spell swings momentum as visitors lose five wickets early', 'Live Scorecard & Commentary: Tight seam movement under morning cloud cover puts hosts firmly ahead.', {
    id: 'c7',
    image: '/images/thumb-cricket.jpg',
    badgeType: 'live',
    badgeText: 'Live',
    subCategory: 'Cricket',
  }),
  makeStory('top', 10, 'Urban rail authority completes overnight signalling trials on airport express line', 'Commuters can expect three-minute peak headways once final safety certification wraps up this month.', {
    id: 'c8',
    image: '/images/thumb-auto-ev.jpg',
    badgeType: 'video',
    badgeText: '02:48',
    subCategory: 'Infrastructure',
  }),
  makeStory('top', 11, 'Central bank liquidity panel signals steady stance ahead of winter industrial output data', 'Bond yields held within a narrow band as treasury desks awaited Friday’s inflation print.', {
    id: 'c9',
    image: '/images/thumb-bullion.jpg',
    badgeType: 'plus',
    subCategory: 'Economy',
  }),

  // WORLD (15+ stories for 5 cols x 3 rows)
  ...[
    ['Canadian homeowner and partner ordered to repay $121,500 under municipal housing pact', 'video', '/images/thumb-diplomacy.jpg', 'Rest of World'],
    ['Appellate court overturns ruling on cross-border inheritance trust dispute', 'video', '/images/hero-civic-dome.jpg', 'US'],
    ['European energy summit weighs winter grid storage and LNG buffer targets', 'video', '/images/thumb-aviation.jpg', 'Europe'],
    ['Search teams reunite missing hiker with family after overnight mountain rescue', 'video', '/images/select-observatory.jpg', 'US'],
    ['1988 drought transformed how this 6,500-acre family farm stores winter rainfall', 'video', '/images/select-water-cities.jpg', 'Times Evoke'],
    ['North Sea wind interconnectors clear final subsea cable safety testing', null, '/images/thumb-auto-ev.jpg', 'Europe'],
    ['Maritime trade coalition finalizes digital customs corridor across 14 port hubs', null, '/images/thumb-aviation.jpg', 'World'],
    ['Regional transit agencies pilot unified contactless fare clearing across border towns', null, '/images/thumb-diplomacy.jpg', 'US'],
    ['Semiconductor packaging hubs expand cleanroom apprenticeships for 2027 intake', null, '/images/thumb-tech-npu.jpg', 'China'],
    ['Solar-powered desalination plants hit record low per-litre energy cost in Gulf corridor', null, '/images/select-water-cities.jpg', 'Middle East'],
    ['Three compliance whistleblowers receive record restitution after global tax probe', 'video', '/images/thumb-bullion.jpg', 'UK'],
    ['High-altitude observatory captures wide-field infrared spectrum of exoplanet belt', 'gallery', '/images/select-observatory.jpg', 'World'],
    ['European Parliament debates standardized repairability scores for consumer appliances', null, '/images/thumb-tech-npu.jpg', 'Europe'],
    ['Commonwealth museum alliance launches open digital archive of maritime maps', null, '/images/thumb-science-fossil.jpg', 'UK'],
    ['UN urban resilience report highlights cool-roof blueprints for subtropical cities', 'plus', '/images/select-water-cities.jpg', 'Times Evoke'],
  ].map(([title, badge, img, sub], idx) =>
    makeStory('world', idx + 1, title, `${title}. Correspondents report key policy and diplomatic impacts across international desks.`, {
      image: img,
      badgeType: badge,
      badgeText: badge === 'video' ? '02:40' : badge === 'gallery' ? '8' : null,
      subCategory: sub,
    })
  ),

  // BUSINESS (15+ stories)
  ...[
    ['Conglomerate confirms six-month public listing roadmap ahead of regulatory review', 'video', '/images/thumb-bullion.jpg', 'India Business'],
    ['Rs 8,872 cr allocated for coastal port-rail expansion and maritime logistics corridors', 'video', '/images/thumb-aviation.jpg', 'Infrastructure'],
    ['Multilateral bank raises domestic growth forecast on resilient services exports', 'video', '/images/hero-civic-dome.jpg', 'Economy'],
    ['High court clarifies commercial lease obligations in landmark family enterprise dispute', 'video', '/images/thumb-diplomacy.jpg', 'Business'],
    ['Trade pact targets $100 billion cross-border clean-tech and infrastructure investment', 'video', '/images/promo-ai-leaders.jpg', 'International Business'],
    ['Credit card minimum-due traps: How compounding interest erodes household savings', null, '/images/thumb-bullion.jpg', 'Financial Literacy'],
    ['Quick-commerce warehouses expand 15-minute electronics and pharmacy delivery zones', null, '/images/thumb-tech-npu.jpg', 'India Business'],
    ['Currency holds steady at 92.61 against dollar amid firm equity inflows', null, '/images/thumb-bullion.jpg', 'Economy'],
    ['Stock market today: Banking and capital-goods indices rally over 500 points', null, '/images/thumb-bullion.jpg', 'Business'],
    ['Crude oil prices cool as seasonal refinery runs stabilize global supply', null, '/images/thumb-auto-ev.jpg', 'Petrol Price'],
    ['Central bank governor cautions on inflation risks ahead of quarterly policy vote', null, '/images/hero-civic-dome.jpg', 'Economy'],
    ['Aviation alliances hold 90% slot share across major metropolitan trunk routes', null, '/images/thumb-aviation.jpg', 'Infrastructure'],
    ['Top mutual fund SIP inflows cross fresh monthly milestone on retail participation', 'plus', '/images/thumb-bullion.jpg', 'Mutual Funds'],
    ['Institutional block deal trims 3% stake in power transmission utility', null, '/images/thumb-auto-ev.jpg', 'India Business'],
    ['Gold rates today ease from record highs; jewellers report steady festive bookings', null, '/images/thumb-bullion.jpg', 'Gold Rates Today'],
  ].map(([title, badge, img, sub], idx) =>
    makeStory('business', idx + 1, title, `${title}. Market desks track quarterly earnings, capital flows, and treasury yields.`, {
      image: img,
      badgeType: badge,
      badgeText: badge === 'video' ? '03:15' : null,
      subCategory: sub,
    })
  ),

  // TECH (15+ stories)
  ...[
    ['Enterprise AI lab chief updates 18-month workplace automation outlook after field deployments', 'video', '/images/promo-ai-leaders.jpg', 'AI News'],
    ['Workspace productivity suite adds automated multi-step task agents across docs and sheets', 'video', '/images/thumb-tech-npu.jpg', 'AI News'],
    ['Cloud chief outlines how deterministic enterprise workflows reshape SaaS pricing', 'video', '/images/promo-ai-leaders.jpg', 'Tech News'],
    ['Console maker sets phase-out timeline for optical disc editions across flagship titles', 'video', '/images/thumb-tech-npu.jpg', 'Gaming'],
    ['AI safety summit: Executives debate verification standards for autonomous coding agents', 'video', '/images/promo-ai-leaders.jpg', 'AI News'],
    ['Edge NPUs bring offline real-time voice transcription to mid-range student notebooks', null, '/images/thumb-tech-npu.jpg', 'Laptops & PC'],
    ['European regulators designate major hyperscale cloud platforms for interoperability review', null, '/images/thumb-tech-npu.jpg', 'Tech News'],
    ['Platform engineering updates confidentiality rules for contractor safety disclosures', null, '/images/promo-ai-leaders.jpg', 'Social'],
    ['How career resilience metrics are evolving in an era of AI pair-programming', null, '/images/promo-ai-leaders.jpg', 'Tech Tips'],
    ['Wi-Fi 7 mesh routers drop below ₹15,000 as multi-gigabit fiber expands to tier-2 towns', null, '/images/thumb-tech-npu.jpg', 'Gadgets'],
    ['Next-gen image editor rolls out object-level vector masking on mobile browsers', null, '/images/thumb-tech-npu.jpg', 'Mobile & Tabs'],
    ['Open-weights coding models shrink RAM footprint by 40% on consumer GPUs', null, '/images/thumb-tech-npu.jpg', 'AI News'],
    ['Home robotics chief targets household chores with 85-joint dexterous manipulators', 'video', '/images/thumb-tech-npu.jpg', 'Technology'],
    ['Solid-state silicon anodes push thin flagship smartphones past 6,000 mAh capacity', null, '/images/thumb-tech-npu.jpg', 'Mobile & Tabs'],
    ['5 compact mirrorless cameras tested for travel creators under ₹90,000', 'gallery', '/images/select-observatory.jpg', 'Reviews'],
  ].map(([title, badge, img, sub], idx) =>
    makeStory('tech', idx + 1, title, `${title}. Benchmarked in our hardware & software engineering lab.`, {
      image: img,
      badgeType: badge,
      badgeText: badge === 'video' ? '04:05' : badge === 'gallery' ? '6' : null,
      subCategory: sub,
    })
  ),

  // CRICKET (15+ stories for full-width 5x3 mega-menu)
  ...[
    ['Exclusive: Star wicketkeeper-batter set to lead Delhi franchise ahead of 2027 season', 'video', '/images/thumb-cricket.jpg', 'IPL 2026'],
    ['Multi-player trade talks heat up between two western franchises before retention lock', 'video', '/images/thumb-cricket.jpg', 'Cricket'],
    ['Teen batting prodigy named state white-ball captain after record youth tour', 'video', '/images/thumb-cricket.jpg', 'Cricket'],
    ['Opener eyes 4,000-run ODI milestone ahead of three-match home island series', 'video', '/images/thumb-cricket.jpg', 'IND Vs NZ'],
    ['Pace captain wins over Perth crowd with clinical five-wicket burst in opening Test', 'video', '/images/thumb-cricket.jpg', 'Ashes'],
    ['Debutant scripts Test double-century milestone, joins elite domestic batting club', null, '/images/thumb-cricket.jpg', 'Cricket'],
    ['All-rounder secures major trade move in pace-bowling swap before auction deadline', null, '/images/thumb-cricket.jpg', 'IPL 2026'],
    ['Former Test captain breaks down reverse-swing tactics for five-match away tour', null, '/images/thumb-cricket.jpg', 'Cricket'],
    ['How calm leadership lessons shaped a World Cup-winning dressing room', null, '/images/thumb-cricket.jpg', 'Cricket'],
    ['Senior skipper backs 50-over ODI rhythm as vital bridge between T20s and Tests', null, '/images/thumb-cricket.jpg', 'Cricket'],
    ['Curator promises balanced pace and bounce ahead of pink-ball Test opener', null, '/images/thumb-cricket.jpg', 'Cricket'],
    ['Tennis-ball T10 league playoffs deliver twin super-over thrillers under lights', null, '/images/thumb-cricket.jpg', 'Live Cricket Score'],
    ['Young opener addresses franchise retention talks ahead of domestic red-ball round', null, '/images/thumb-cricket.jpg', 'IPL 2026'],
    ['Aerospace engineer in state dugout brings telemetry analytics to bowling plans', 'plus', '/images/thumb-cricket.jpg', 'Cricket'],
    ['Middle-order keeper sets 600-run domestic season target to cement national spot', null, '/images/thumb-cricket.jpg', 'IND vs SA'],
  ].map(([title, badge, img, sub], idx) =>
    makeStory('cricket', idx + 1, title, `${title}. Full ball-by-ball context and dressing room insights.`, {
      image: img,
      badgeType: badge,
      badgeText: badge === 'video' ? '03:18' : null,
      subCategory: sub,
    })
  ),

  // SPORTS (15+ stories)
  ...[
    ['IND vs SA Live: Seamers strike early as visitors slip to 68/4 before lunch', 'video', '/images/thumb-cricket.jpg', 'Cricket'],
    ['Champions League tactical shift: High-press midfield traps reshape away ties', 'video', '/images/thumb-cricket.jpg', 'Football'],
    ['Grand Slam warm-up: Hardcourt pace metrics favour aggressive baseline returners', 'gallery', '/images/thumb-cricket.jpg', 'Tennis'],
    ['World Chess circuit: Rapid tiebreaks elevate two teen contenders to top seed', 'video', '/images/thumb-cricket.jpg', 'Chess'],
    ['Formula 1 winter aero tests spotlight active front-wing telemetry rules', 'video', '/images/thumb-auto-ev.jpg', 'F1'],
    ['Badminton Super 750: Defensive retrieval wins 48-shot semifinal rally', null, '/images/thumb-cricket.jpg', 'Badminton'],
    ['National shooting trials: Junior rifle trio breaks qualification record', null, '/images/thumb-cricket.jpg', 'Shooting'],
    ['Hockey Pro League: Penalty-corner variations lift hosts in fourth-quarter comeback', null, '/images/thumb-cricket.jpg', 'Hockey'],
    ['Ranji Trophy round-up: Twin centuries anchor southern zone quarterfinal chase', null, '/images/thumb-cricket.jpg', 'Cricket'],
    ['Women’s T20 series: Spin trio restricts visitors to under six an over', null, '/images/thumb-cricket.jpg', "Women's T20 WC 2026"],
    ['Marathon majors: East African pacers target sub-2:02 winter course split', null, '/images/thumb-cricket.jpg', 'Athletics'],
    ['NBA Western Conference surge: Spacing metrics transform fourth-quarter lineups', null, '/images/thumb-cricket.jpg', 'NBA'],
    ['Boxing Olympic qualifiers: Featherweight bout goes down to split judges card', null, '/images/thumb-cricket.jpg', 'Boxing'],
    ['Asian Games T20 prep: Selection panel maps workload windows for pacers', 'plus', '/images/thumb-cricket.jpg', "Asian Games Men's T20"],
    ['WPL auction watchlist: Uncapped domestic spinners draw heavy franchise interest', null, '/images/thumb-cricket.jpg', 'WPL'],
  ].map(([title, badge, img, sub], idx) =>
    makeStory('sports', idx + 1, title, `${title}. Follow live match centres, standings, and tactical breakdowns.`, {
      image: img,
      badgeType: badge,
      badgeText: badge === 'video' ? '04:12' : badge === 'gallery' ? '9' : null,
      subCategory: sub,
    })
  ),

  // ENTERTAINMENT (15+ stories)
  ...[
    ['Star siblings address viral talk-show banter in candid winter podcast appearance', 'video', '/images/community-group.jpg', 'Hindi'],
    ['Regional indie drama earns standing ovation at international film panorama', 'video', '/images/community-group.jpg', 'Movie Reviews'],
    ['Behind the scenes: Practical miniature sets steal spotlight in period thriller', 'gallery', '/images/select-observatory.jpg', 'Tamil'],
    ['Acoustic folk collective announces 10-city amphitheatre winter concert tour', 'video', '/images/community-group.jpg', 'Music'],
    ['Veteran cinematographer reflects on transitioning from 35mm to large format', 'video', '/images/select-observatory.jpg', 'English'],
    ['Weekend theatre roundup: 5 new contemporary plays opening across metro stages', null, '/images/community-group.jpg', 'English'],
    ['Restored 1960s classic returns to single-screen cinemas in 4K archival print', null, '/images/community-group.jpg', 'Hindi'],
    ['Malayalam crime anthology confirms second season with coastal location shoot', null, '/images/select-water-cities.jpg', 'Malayalam'],
    ['Composer duo debuts live orchestral symphony blending classical ragas and brass', null, '/images/community-group.jpg', 'Music'],
    ['Telugu period action epic crosses major global box-office weekend milestone', null, '/images/community-group.jpg', 'Telugu'],
    ['Directors roundtable: Shooting long single-take sequences on location', null, '/images/community-group.jpg', 'Movie Reviews'],
    ['Kannada sci-fi short earns jury prize at Asian independent film showcase', null, '/images/select-observatory.jpg', 'Kannada'],
    ['Festival fashion red carpet: Handloom silhouettes take centre stage', 'gallery', '/images/thumb-lifestyle-wellness.jpg', 'Photos'],
    ['Box office report: Family comedy holds strong weekday occupancy in tier-2 hubs', null, '/images/community-group.jpg', 'Hindi'],
    ['Marathi stage adaptation celebrates 250th sold-out performance in Pune', null, '/images/community-group.jpg', 'Marathi'],
  ].map(([title, badge, img, sub], idx) =>
    makeStory('entertainment', idx + 1, title, `${title}. Reviews, interviews, and backstage dispatches.`, {
      image: img,
      badgeType: badge,
      badgeText: badge === 'video' ? '03:22' : badge === 'gallery' ? '7' : null,
      subCategory: sub,
    })
  ),

  // TV (15+ stories)
  ...[
    ['Veteran comedy star opens up on family resilience and patching up long-standing rift', 'gallery', '/images/community-group.jpg', 'Hindi'],
    ['Weekend reality finale brings together classic season winners for charity special', 'video', '/images/community-group.jpg', 'TV News'],
    ['Prime-time courtroom drama crosses 500 episodes with live studio episode', 'video', '/images/hero-civic-dome.jpg', 'Hindi'],
    ['Regional cooking contest introduces zero-waste heritage grain challenge', 'gallery', '/images/thumb-lifestyle-wellness.jpg', 'Tamil'],
    ['Crime anthology showrunner reveals location secrets behind snowy hill-station arc', 'video', '/images/select-observatory.jpg', 'TV News'],
    ['Quiz host marks silver jubilee milestone with special alumni championship week', null, '/images/community-group.jpg', 'Hindi'],
    ['Bengali musical talent show spotlights folk percussionists from rural districts', null, '/images/community-group.jpg', 'Bengali'],
    ['Telugu family soap tops weekly TRP charts following high-stakes wedding twist', null, '/images/community-group.jpg', 'Telugu'],
    ['Behind the camera: How live multi-cam comedy sets film 40 pages in a single day', null, '/images/community-group.jpg', 'Videos'],
    ['Kannada weekend talk show hosts Olympians for youth fitness episode', null, '/images/thumb-cricket.jpg', 'Kannada'],
    ['Marathi historical serial wins praise for authentic 18th-century costume research', null, '/images/thumb-lifestyle-wellness.jpg', 'Marathi'],
    ['English late-night satire series renews for expanded 2027 broadcast schedule', null, '/images/community-group.jpg', 'English'],
    ['Malayalam sitcom cast reunites for New Year musical special on coastal backwaters', null, '/images/select-water-cities.jpg', 'Malayalam'],
    ['Costume designer shares archive sketches from iconic 1990s television epics', 'gallery', '/images/thumb-lifestyle-wellness.jpg', 'Photos'],
    ['Streaming-TV crossover: Why broadcast dramas are adopting 12-episode seasonal arcs', null, '/images/community-group.jpg', 'TV News'],
  ].map(([title, badge, img, sub], idx) =>
    makeStory('tv', idx + 1, title, `${title}. Television schedules, ratings, and cast interviews.`, {
      image: img,
      badgeType: badge,
      badgeText: badge === 'video' ? '02:45' : badge === 'gallery' ? '6' : null,
      subCategory: sub,
    })
  ),

  // INDIA, CITY, AUTO, TRAVEL, LIFESTYLE, SCIENCE, TONI+
  makeStory('india', 1, 'Parliament winter schedule prioritizes coastal resilience and urban transit bills', 'Cabinet legislative agenda sets six debate windows before winter recess.', { image: '/images/hero-civic-dome.jpg', subCategory: 'Parliament' }),
  makeStory('india', 2, 'Southern metro rail corridors test automated platform screen doors across 18 stations', 'Signalling upgrades aim to trim peak-hour dwell time by 25 seconds per stop.', { image: '/images/thumb-auto-ev.jpg', subCategory: 'Tamil Nadu' }),
  makeStory('india', 3, 'Solar rooftop subsidy portal crosses two million verified household filings', 'Net-metering approvals now clear within 10 working days across 14 state discoms.', { image: '/images/select-water-cities.jpg', subCategory: 'Featured' }),
  makeStory('india', 4, 'Cyber safety taskforce launches unified helpline against digital-arrest scams', 'Telecom carriers block 18,000 spoofed VoIP headers in coordinated crackdown.', { image: '/images/thumb-tech-npu.jpg', subCategory: 'Digital Arrest' }),

  makeStory('city', 1, 'Chennai coastal flood-mitigation drains pass pre-monsoon flow stress test', 'Corporation engineers deployed 42 automated level sensors across southern basins.', { image: '/images/select-water-cities.jpg', city: 'Chennai', subCategory: 'Chennai' }),
  makeStory('city', 2, 'Mumbai coastal tunnel logs 1.2 million toll-free commuter crossings in opening month', 'Feeder electric buses cut south-central travel times by nearly 35 minutes.', { image: '/images/thumb-auto-ev.jpg', city: 'Mumbai', subCategory: 'Mumbai' }),
  makeStory('city', 3, 'Bengaluru suburban rail corridor clears final utility-shifting milestone', 'Elevated viaduct piers along the tech corridor are scheduled for girder launch next week.', { image: '/images/hero-civic-dome.jpg', city: 'Bengaluru', subCategory: 'Bengaluru' }),
  makeStory('city', 4, 'Delhi winter clean-air drive expands mechanized street sweeping to 90 arterial roads', 'Municipal teams pair water misting with real-time PM2.5 corridor sensors.', { image: '/images/select-water-cities.jpg', city: 'Delhi', subCategory: 'Delhi' }),
  makeStory('city', 5, 'Hyderabad metro phase-2 alignment links airport expressway with IT corridor', 'Station integration plans add covered skywalks and last-mile e-bike docks.', { image: '/images/thumb-auto-ev.jpg', city: 'Hyderabad', subCategory: 'Hyderabad' }),
  makeStory('city', 6, 'Kolkata riverfront ferry terminals add contactless smartcard turnstiles', 'Commuters can now transfer seamlessly between east-west metro and Hooghly launches.', { image: '/images/select-water-cities.jpg', city: 'Kolkata', subCategory: 'Kolkata' }),

  makeStory('auto', 1, 'First Drive: 600 km real-world highway range test in the Apex EV Tourer', 'Highway regen calibration and 350 kW charging speeds redefine long-distance electric touring.', { image: '/images/thumb-auto-ev.jpg', badgeType: 'video', badgeText: '09:18', subCategory: 'EVs & Mobility' }),
  makeStory('auto', 2, 'Compact hybrid SUVs gain ground as urban buyers weigh real-world fuel economy', 'Strong-hybrid powertrains deliver 24 km/l in dense bumper-to-bumper commuter loops.', { image: '/images/thumb-auto-ev.jpg', subCategory: 'Car News' }),
  makeStory('auto', 3, 'Mid-capacity scramblers balance highway refinement with gravel poise', 'Updated long-travel suspension and switchable ABS broaden weekend touring capability.', { image: '/images/thumb-auto-ev.jpg', subCategory: 'Two-Wheelers' }),

  makeStory('travel', 1, '7 quiet heritage homestays tucked inside Nilgiri tea estates', 'Mist-wrapped stone bungalows offer guided botanical walks and single-estate tastings.', { image: '/images/select-observatory.jpg', badgeType: 'gallery', badgeText: '9' }),
  makeStory('travel', 2, 'One day, two landscapes: Alpine foothills and salt flats on a single scenic rail route', 'Panoramic observation cars connect desert plateaus to snow-dusted mountain passes.', { image: '/images/thumb-aviation.jpg' }),

  makeStory('science', 1, 'Fossil bed discovery reveals three previously unknown feathered dinosaur species', 'Sedimentary scans illuminate early avian wing evolution across 125-million-year-old strata.', { image: '/images/thumb-science-fossil.jpg', badgeType: 'video', badgeText: '05:50' }),
  makeStory('science', 2, 'Archaeologists spend 18 months mapping Bronze Age trade seals along river basin', 'Excavations reveal standardized weights and kiln workshops linking coastal ports.', { image: '/images/thumb-science-fossil.jpg', badgeType: 'video', badgeText: '06:21' }),

  makeStory('lifestyle', 1, 'Regional winter millet bowls and slow-simmered broths worth cooking tonight', 'Nutritionists highlight fermented grains and seasonal greens for cold-weather immunity.', { image: '/images/thumb-lifestyle-wellness.jpg', badgeType: 'video', badgeText: '03:34', subCategory: 'Food' }),
  makeStory('lifestyle', 2, 'Neurologist explains how blood-sugar swings affect afternoon cognitive focus', 'Balanced protein-fibre lunches stabilize energy and prevent mid-afternoon slump.', { image: '/images/thumb-lifestyle-wellness.jpg', badgeType: 'video', badgeText: '03:08', subCategory: 'Health+' }),

  makeStory('toni-plus', 1, 'Inside the grid-scale battery storage boom reshaping peak power tariffs', 'Deep-dive analysis into LFP megawatt banks stabilizing evening renewable grids.', { image: '/images/thumb-tech-npu.jpg', badgeType: 'plus' }),
  makeStory('toni-plus', 2, 'Urban aquifers: The quiet revival of recharge wells across dry neighbourhoods', 'Citizen hydrologists and municipal engineers map restored groundwater tables.', { image: '/images/select-water-cities.jpg', badgeType: 'plus' }),
  makeStory('toni-plus', 3, 'Night freight corridors: Why rail logistics is reclaiming coastal container trade', 'Dedicated double-stack lines slash door-to-port transit times for manufacturers.', { image: '/images/thumb-aviation.jpg', badgeType: 'plus' }),
];

export const SEED_POLL = {
  id: 'poll-transit-2027',
  question: 'Will unified metro-bus transit passes measurably reduce peak-hour city traffic in 2027?',
  options: [
    { id: 'yes', label: 'Yes', votes: 2180, sort_order: 1 },
    { id: 'no', label: 'No', votes: 940, sort_order: 2 },
  ],
};

export const SEED_COMMUNITY_POSTS = [
  {
    author_name: 'Aarav M.',
    topic: 'Urban Transit',
    content: 'Unified metro-bus QR passes in Chennai have already shaved 15 minutes off my daily morning commute.',
    likes: 18,
  },
  {
    author_name: 'Meera K.',
    topic: 'Tech & AI',
    content: 'Curious how offline edge NPUs perform on battery life for all-day university note-taking.',
    likes: 11,
  },
];
