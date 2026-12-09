import { makeEditorialThumb } from '../utils/editorialThumb';

export const EDITIONS = [
  { code: 'IN', label: 'India (IN)', city: 'Chennai', temp: '25.2°C' },
  { code: 'US', label: 'United States (US)', city: 'New York', temp: '8.4°C' },
  { code: 'UK', label: 'United Kingdom (UK)', city: 'London', temp: '10.1°C' },
  { code: 'GCC', label: 'Middle East (GCC)', city: 'Dubai', temp: '25.6°C' },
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

export const NAV_ITEMS = [
  { id: 'videos', label: 'Videos', path: '/section/videos', hoverType: 'none' },
  { id: 'city', label: 'City', path: '/section/city', hoverType: 'city-dir', hasCaret: true },
  { id: 'india', label: 'India', path: '/section/india', hoverType: 'india-dir', hasCaret: true },
  { id: 'world', label: 'World', path: '/section/world', hoverType: 'story-1col', hasCaret: true },
  { id: 'business', label: 'Business', path: '/section/business', hoverType: 'story-2col', hasCaret: true },
  { id: 'tech', label: 'Tech', path: '/section/tech', hoverType: 'story-1col', hasCaret: true },
  { id: 'gadgets-now', label: 'Gadgets Now', path: '/section/gadgets-now', hoverType: 'none' },
  { id: 'cricket', label: 'Cricket', path: '/section/cricket', hoverType: 'story-full', hasCaret: true },
  { id: 'sports', label: 'Sports', path: '/section/sports', hoverType: 'story-2col', hasCaret: true },
  { id: 'entertainment', label: 'Entertainment', path: '/section/entertainment', hoverType: 'story-2col', hasCaret: true },
  { id: 'auto', label: 'Auto', path: '/section/auto', hoverType: 'none' },
  { id: 'travel', label: 'Travel', path: '/section/travel', hoverType: 'none' },
  { id: 'tv', label: 'TV', path: '/section/tv', hoverType: 'story-1col', hasCaret: true },
];

export const CITY_DIRECTORY = {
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
};

export const INDIA_DIRECTORY_LINKS = [
  'Featured', 'Gadgets Now', 'Urban Safety', 'Maharashtra', 'Delhi', 'Karnataka',
  'Telangana', 'West Bengal', 'Tamil Nadu', 'Andhra Pradesh', 'Discussion Forums',
  'Uttar Pradesh', 'Gujarat', 'Rajasthan', 'Punjab', 'Odisha', 'Madhya Pradesh',
  'Haryana', 'Tripura', 'Uttarakhand', 'Bihar', 'Kerala', 'Assam', 'Arunachal Pradesh',
  'Manipur', 'Chhattisgarh', 'Jammu Kashmir', 'Nagaland', 'Jharkhand', 'Meghalaya',
  'Himachal Pradesh', 'Web Stories', 'Digital Arrest', 'Policy Watch', 'Civic Reforms',
  'Mindfulness Hub', 'Heritage Trails', 'Regional Festivals',
];

export const STORY_MEGA_LEFT_RAILS = {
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
};

export const MORE_DROPDOWN_LINKS = [
  'TONI Women',
  'Astro',
  'Education',
  'Life & Style',
  'Web Series',
  'Times Evoke',
  'Photos',
  'Blogs',
  'Economy',
  'TONI Exclusive',
  'Discussion Forums',
  'Celebrations',
  'TONI Games',
  'Festival Specials',
  'Cultural Calendar',
];

export const DIRECTORY_COLUMNS = [
  [
    {
      title: 'News',
      category: 'india',
      links: ['India News', 'World News', 'City News', 'Opinion & Editorial', 'Parliament Briefings', 'Education'],
    },
    {
      title: 'Editorial Picks',
      category: 'india',
      links: ['Daily Audio Briefing', 'Interactive Polls', 'Visual Stories', 'Special Investigations'],
    },
  ],
  [
    {
      title: 'Business & Markets',
      category: 'business',
      links: ['Sensex & Nifty', 'Banking & Finance', 'Startups', 'Macro Policy', 'Personal Finance', 'Tax Guides'],
    },
    {
      title: 'Technology',
      category: 'tech',
      links: ['AI & Software', 'Smartphones', 'Laptops & Wearables', 'How-To Guides', 'Product Comparisons'],
    },
  ],
  [
    {
      title: 'Sports',
      category: 'sports',
      links: ['Cricket Live Scores', 'Test & ODI Series', 'Football', 'Tennis Grand Slams', 'Badminton', 'Chess'],
    },
    {
      title: 'Auto & Mobility',
      category: 'auto',
      links: ['EV Launches', 'Car Reviews', 'Two-Wheelers', 'Highway Infrastructure'],
    },
  ],
  [
    {
      title: 'Entertainment',
      category: 'entertainment',
      links: ['Cinema Releases', 'OTT Streaming', 'Regional Film News', 'Music & Culture', 'TV & Reality'],
    },
    {
      title: 'Lifestyle',
      category: 'lifestyle',
      links: ['Health & Wellness', 'Style & Trends', 'Food & Recipes', 'Travel Destinations', 'Parenting'],
    },
  ],
  [
    {
      title: 'Services & Tools',
      category: 'services',
      links: ['Read ePaper', 'Weather Forecast', 'Flight Price Tracker', 'Newsletters', 'Community Forum', 'Saved Articles'],
    },
  ],
];

export const IN_THE_NEWS_LINKS = [
  { label: 'Winter Parliament', slug: 'india' },
  { label: 'Mobility Summit', slug: 'auto' },
  { label: 'Sports Honours', slug: 'sports' },
  { label: 'Clean Energy Pact', slug: 'business' },
  { label: 'Tech & AI Forum', slug: 'tech' },
  { label: 'Education Conclave', slug: 'education' },
  { label: 'IND vs SA Live', slug: 'cricket' },
];

export const TRENDING_SEARCHES = [
  'Winter Weather Advisory',
  'Supreme Court Constitutional Bench',
  'Quarterly Repo Rate Outlook',
  'Metro Rail Phase Expansion',
  'Women Cricket Series Live',
];

export const BREAKING_NEWS = {
  badge: 'Now Playing',
  id: 'lead-1',
  slug: 'lead-1',
  headline: 'Constitutional Bench reviews reservation ceiling rules; states submit compliance timelines',
};

export const HERO_LEFT_LEAD = {
  id: 'left-lead-1',
  slug: 'left-lead-1',
  title: 'Search teams rescue missing hiker after overnight sub-zero cold in mountain pass',
  duration: '04:53',
  image: makeEditorialThumb('world', 'mountain-rescue'),
};

export const HERO_LEFT_ITEMS = [
  { id: 'l1', cat: 'Europe', isVideo: true, title: 'Street sanitation worker returns lost €12,000 pouch, offered permanent municipal role' },
  { id: 'l2', cat: 'Tech News', isVideo: true, title: 'Enterprise software chief on early-morning restructures: Firms must audit operational costs' },
  { id: 'l3', cat: 'Travel', isVideo: false, title: 'One day, two landscapes: Alpine foothills and salt flats on a single scenic rail route' },
  { id: 'l4', cat: 'Spotlight', isVideo: false, title: 'How ergonomic precision optics cut visual fatigue in control rooms and clinics' },
  { id: 'l5', cat: 'India', isVideo: true, title: 'Coalition leaders outline parliamentary floor strategy ahead of key constitutional vote' },
  { id: 'l6', cat: 'News', isVideo: true, title: 'Festival panel updates speaker guidelines following diplomatic visa review' },
  { id: 'l7', cat: 'Europe', isVideo: true, title: 'Regional transit talks stall as northern rail corridors review freight subsidies' },
  { id: 'l8', cat: 'India', isVideo: true, title: 'Coastal port expansion clears environmental audit with mangrove buffer safeguards' },
  { id: 'l9', cat: 'Rest of World', isVideo: true, title: 'Maritime patrol monitors new orbital test launches across eastern sea corridor' },
  { id: 'l10', cat: 'Business', isVideo: false, title: 'Export credit council introduces faster digital customs clearance for MSMEs' },
  { id: 'l11', cat: 'Science', isVideo: true, title: 'Deep-ocean weather buoys upgrade cyclone wind-speed forecasting accuracy' },
  { id: 'l12', cat: 'Education', isVideo: false, title: 'National open-courseware library adds multilingual engineering lab modules' },
];

export const HERO_PRIMARY_STORIES = [
  {
    id: 'lead-1',
    slug: 'lead-1',
    title: 'Apex court observes 10% economic quota must fit within existing 50% general pool',
    duration: '06:01',
    image: '/images/hero-civic-dome.jpg',
  },
  {
    id: 'lead-2',
    slug: 'lead-2',
    title: 'Updated: Parliament committee proposes unified framework for state urban transit boards',
    duration: '04:18',
    image: makeEditorialThumb('civic', 'parliament-update'),
  },
];

export const HERO_CENTER_SECONDARY = [
  {
    id: 'c1',
    title: 'Coalition talks hit turbulence as key regional partner shifts alignment',
    synopsis: 'Senior negotiators met late into the evening as cabinet portfolios and legislative timelines were renegotiated.',
    image: '/images/thumb-diplomacy.jpg',
    badge: { type: 'video', text: '02:15' },
  },
  {
    id: 'c2',
    title: 'Precious metals pull back sharply from peaks: Are bullion allocations still safe?',
    synopsis: 'A swift correction in gold and silver futures has prompted retail portfolios to reassess hedging ratios.',
    image: '/images/thumb-bullion.jpg',
    badge: { type: 'plus' },
  },
  {
    id: 'c3',
    title: 'Three audit whistleblowers awarded record payout after $1bn tax settlement',
    synopsis: 'In a landmark compliance ruling, regulators finalized restitution payments tied to multi-year filings.',
    image: makeEditorialThumb('business', 'tax-settlement'),
    badge: { type: 'video', text: '04:17' },
  },
  {
    id: 'c4',
    title: '“Remain vigilant”: Foreign ministry updates regional aviation and transit advisory',
    synopsis: 'Airlines operating western corridor routes adjusted flight paths following updated civil aviation guidance.',
    image: '/images/thumb-aviation.jpg',
    badge: { type: 'video', text: '01:51' },
  },
  {
    id: 'c5',
    title: 'Sports federation election heats up as state associations file joint nominations',
    synopsis: 'With 26 state units submitting verified delegate rolls, campaigning enters its final week.',
    image: makeEditorialThumb('sports', 'federation-vote'),
    badge: { type: 'video', text: '03:04' },
  },
  {
    id: 'c6',
    title: '10 timeless botanical names inspired by regional literature and heritage',
    synopsis: 'Parents looking for concise, meaningful names are turning toward classic archival lexicons.',
    image: makeEditorialThumb('lifestyle', 'botanical-names'),
    badge: { type: 'gallery' },
  },
  {
    id: 'c7',
    title: 'IND vs SA Live: Opening spell swings momentum as visitors lose five wickets early',
    synopsis: 'Live Scorecard & Commentary: Tight seam movement under morning cloud cover puts hosts firmly ahead.',
    image: '/images/thumb-cricket.jpg',
    badge: { type: 'live' },
  },
  {
    id: 'c8',
    title: 'Urban rail authority completes overnight signalling trials on airport express line',
    synopsis: 'Commuters can expect three-minute peak headways once final safety certification wraps up this month.',
    image: makeEditorialThumb('civic', 'airport-express'),
    badge: { type: 'video', text: '02:48' },
  },
  {
    id: 'c9',
    title: 'Central bank liquidity panel signals steady stance ahead of winter industrial output data',
    synopsis: 'Bond yields held within a narrow band as treasury desks awaited Friday’s inflation print.',
    image: makeEditorialThumb('business', 'bond-yields'),
    badge: { type: 'plus' },
  },
];

export const PROMO_SLIDES = [
  {
    eyebrow: 'Young Leaders Masterclass',
    title: 'AI is shaping the careers of tomorrow — Learn, Create, Grow',
    cta: 'Register Today',
    image: '/images/promo-ai-leaders.jpg',
  },
  {
    eyebrow: 'Editorial Briefing',
    title: 'Get morning market & policy insights in your inbox by 7 AM',
    cta: 'Subscribe Free',
    image: makeEditorialThumb('business', 'morning-brief'),
  },
  {
    eyebrow: 'Weekend Culture Pass',
    title: 'Curated museum walks, architecture talks & literary festivals',
    cta: 'Explore Events',
    image: makeEditorialThumb('lifestyle', 'culture-pass'),
  },
  {
    eyebrow: 'Data Journalism Lab',
    title: 'Interactive budget trackers & city air-quality heatmaps',
    cta: 'View Reports',
    image: makeEditorialThumb('tech', 'data-lab'),
  },
  {
    eyebrow: 'Smart Mobility Summit',
    title: 'EV charging infrastructure & urban battery recycling roundtable',
    cta: 'Book Seat',
    image: makeEditorialThumb('auto', 'mobility-summit'),
  },
];

export const FEATURED_VIDEOS = {
  lead: {
    title: 'Inside the green hydrogen rail trials transforming regional freight corridors',
    duration: '08:14',
    image: makeEditorialThumb('tech', 'hydrogen-rail'),
  },
  items: [
    { id: 'fv1', title: 'How coastal cities are deploying permeable pavement to cut monsoon flooding', duration: '03:45', image: makeEditorialThumb('civic', 'coastal-flood') },
    { id: 'fv2', title: 'Quarterly RBI liquidity briefing: What homebuyers should watch next month', duration: '05:12', image: makeEditorialThumb('business', 'rbi-brief') },
    { id: 'fv3', title: 'Behind the restoration of 19th-century stepwells in western arid districts', duration: '04:08', image: makeEditorialThumb('lifestyle', 'stepwells') },
    { id: 'fv4', title: 'Match highlights: Top-order patience anchors crucial away series turnaround', duration: '06:30', image: makeEditorialThumb('sports', 'match-highlights') },
  ],
};

export const POLL_DATA = {
  id: 'poll-transit-2027',
  question: 'Will unified metro-bus transit passes measurably reduce peak-hour city traffic in 2027?',
  options: [
    { id: 'yes', label: 'Yes', votes: 2180 },
    { id: 'no', label: 'No', votes: 940 },
  ],
};

export const TRENDING_PILLS = [
  'Winter Parliament',
  'Chennai Metro Phase 2',
  'Gold Futures Dip',
  'IND vs SA Scorecard',
  'EV Battery Policy',
  'Monsoon Preparedness',
  'AI Careers Forum',
  'Monarch Butterfly Migration',
  'Orbital Telescope Data',
];

export const EVENT_CAROUSEL = [
  { id: 'ev1', tag: 'Education Conclave', title: 'Global Campus Admissions & Scholarship Forum 2027', image: makeEditorialThumb('civic', 'campus-forum') },
  { id: 'ev2', tag: 'Manufacturing Summit', title: 'Makers & Clean-Tech Supply Chain Awards 2027', image: makeEditorialThumb('tech', 'makers-awards') },
  { id: 'ev3', tag: 'Academic Honours', title: 'Higher Education Excellence & Research Symposium', image: makeEditorialThumb('business', 'education-honours') },
  { id: 'ev4', tag: 'Urban Design Week', title: 'Walkable Neighbourhoods & Public Transit Expo', image: makeEditorialThumb('lifestyle', 'urban-design') },
  { id: 'ev5', tag: 'FinTech Dialogue', title: 'Digital Payments & Cross-Border Settlement Forum', image: makeEditorialThumb('business', 'fintech-forum') },
  { id: 'ev6', tag: 'Cinema Retrospective', title: 'Independent Regional Documentary Showcase', image: makeEditorialThumb('entertainment', 'doc-showcase') },
];

export const TECH_THREE_COL = [
  {
    heading: 'Technology',
    slug: 'tech',
    leadTitle: 'Edge NPUs bring offline voice transcription to mid-range notebooks',
    image: '/images/thumb-tech-npu.jpg',
    links: [
      'Open-weights coding models shrink memory footprint by 40%',
      'Data centres pilot closed-loop rainwater cooling across southern hubs',
      'Browser privacy sandboxes update third-party storage rules',
    ],
  },
  {
    heading: 'Gadgets Now',
    slug: 'gadgets-now',
    leadTitle: '5 compact mirrorless cameras tested for travel creators under ₹90,000',
    image: makeEditorialThumb('tech', 'mirrorless-cam'),
    links: [
      'Flagship OLED monitors drop below 240Hz price barrier',
      'USB-C 240W cable certification checklist before you upgrade',
      'Wearable sleep trackers compared against lab polysomnography',
    ],
  },
  {
    heading: 'Also In News',
    slug: 'india',
    leadTitle: 'Solar rooftop subsidy portal crosses two million verified household filings',
    image: makeEditorialThumb('civic', 'solar-rooftop'),
    links: [
      'Railways introduce automated luggage scanning at 18 junctions',
      'Postal department expands cold-chain parcel lockers to tier-3 towns',
      'Municipal parks add native pollinator meadow belts',
    ],
  },
];

export const CITY_CRIME_RAIL = [
  { id: 'cc1', title: 'Cyber fraud ring busted across three districts; 42 SIM boxes seized', badge: null, image: makeEditorialThumb('crime', 'cyber-ring') },
  { id: 'cc2', title: 'Railway police reunite runaway teen with family via facial-match desk', badge: null, image: makeEditorialThumb('crime', 'rail-rescue') },
  { id: 'cc3', title: 'Customs intercept undeclared luxury watches at international terminal', badge: null, image: makeEditorialThumb('crime', 'customs-check') },
  { id: 'cc4', title: 'Traffic enforcement camera network cuts red-light violations by 31%', badge: null, image: makeEditorialThumb('civic', 'traffic-cam') },
  { id: 'cc5', title: 'Joint inspection seals unlicensed chemical warehouse on industrial belt', badge: null, image: makeEditorialThumb('crime', 'warehouse-audit') },
  { id: 'cc6', title: 'Night patrol recovers stolen heritage brass lamps within 48 hours', badge: null, image: makeEditorialThumb('crime', 'heritage-lamps') },
];

export const ENTERTAINMENT_RAIL = [
  { id: 'en1', title: 'Regional indie drama earns standing ovation at winter film panorama', badge: { kind: 'video', text: '03:22' }, image: makeEditorialThumb('entertainment', 'indie-drama') },
  { id: 'en2', title: 'Behind the scenes: Practical miniature sets steal spotlight in period thriller', badge: { kind: 'gallery', text: '7' }, image: makeEditorialThumb('entertainment', 'miniature-sets') },
  { id: 'en3', title: 'Acoustic folk collective announces 10-city amphitheatre tour', badge: { kind: 'video', text: '01:42' }, image: makeEditorialThumb('entertainment', 'folk-tour') },
  { id: 'en4', title: 'Veteran cinematographer reflects on transitioning from 35mm to large format', badge: { kind: 'video', text: '02:11' }, image: makeEditorialThumb('entertainment', 'cinematography') },
  { id: 'en5', title: 'Weekend theatre roundup: 5 new contemporary plays opening this Friday', badge: { kind: 'video', text: '01:47' }, image: makeEditorialThumb('entertainment', 'theatre-roundup') },
  { id: 'en6', title: 'Restored 1960s classic returns to single-screen cinemas in 4K print', badge: { kind: 'video', text: '02:34' }, image: makeEditorialThumb('entertainment', 'restored-classic') },
];

export const LIFESTYLE_GRID = [
  {
    category: 'Health+',
    heroTitle: 'Neurologist explains how blood-sugar swings affect afternoon cognitive focus',
    badge: { kind: 'video', text: '03:08' },
    image: makeEditorialThumb('lifestyle', 'neuro-focus'),
    subLinks: [
      { text: 'Dinner after 9 PM and heartburn: what sleep clinics advise', icon: 'gallery' },
      { text: 'Strength-training benchmarks for healthy aging after 45', icon: 'video' },
    ],
  },
  {
    category: 'Style',
    heroTitle: 'Handloom denim and tailored linen coats define winter resort wardrobes',
    badge: { kind: 'gallery', text: '4' },
    image: makeEditorialThumb('lifestyle', 'handloom-denim'),
    subLinks: [
      { text: 'Minimalist capsule outerwear picks built for damp coastal evenings', icon: 'gallery' },
      { text: 'Artisan block-print motifs make quiet comeback on runway', icon: 'video' },
    ],
  },
  {
    category: 'Relationships',
    heroTitle: 'Communication rituals that help dual-career couples share household load',
    badge: { kind: 'video', text: '03:16' },
    image: makeEditorialThumb('lifestyle', 'couple-rituals'),
    subLinks: [
      { text: 'Why weekly logistics check-ins ease family scheduling stress', icon: 'gallery' },
      { text: 'Setting healthy screen-free dinner boundaries across generations', icon: 'video' },
    ],
  },
  {
    category: 'Beauty',
    heroTitle: 'Gentle barrier-repair winter skincare routines dermatologists actually use',
    badge: { kind: 'gallery', text: '7' },
    image: makeEditorialThumb('lifestyle', 'winter-skincare'),
    subLinks: [
      { text: '5 cold-pressed botanical oils compared for dry climate', icon: 'gallery' },
      { text: 'Sunscreen reapplication myths in overcast December weather', icon: 'video' },
    ],
  },
  {
    category: 'Parenting',
    heroTitle: 'Child psychologists on nurturing curiosity without overscheduling weekends',
    badge: { kind: 'video', text: '05:45' },
    image: makeEditorialThumb('lifestyle', 'parenting-curiosity'),
    subLinks: [
      { text: 'Reading aloud past age 10 builds deeper comprehension', icon: 'video' },
      { text: 'How outdoor free play strengthens conflict resolution', icon: 'video' },
    ],
  },
  {
    category: 'Food',
    heroTitle: 'Regional winter millet bowls and slow-simmered broths worth cooking tonight',
    badge: { kind: 'video', text: '03:34' },
    image: '/images/thumb-lifestyle-wellness.jpg',
    subLinks: [
      { text: 'Single-origin filter coffee roasters map southern harvest', icon: 'gallery' },
      { text: 'Traditional fermented pickles and gut-friendly spice blends', icon: 'gallery' },
    ],
  },
  {
    category: 'Travel',
    heroTitle: '7 quiet heritage homestays tucked inside Nilgiri tea estates',
    badge: { kind: 'gallery', text: '9' },
    image: makeEditorialThumb('lifestyle', 'nilgiri-estates'),
    subLinks: [
      { text: 'Winter birdwatching trails across wetlands in eastern India', icon: 'gallery' },
      { text: 'Night-train sleeper routes redesigned with panoramic roofs', icon: 'video' },
    ],
  },
  {
    category: 'Astrology',
    heroTitle: 'Monthly planetary transit notes: Focus areas for career & finances',
    badge: { kind: 'video', text: '04:12' },
    image: makeEditorialThumb('spiritual', 'planetary-transit'),
    subLinks: [
      { text: 'Solstice alignment calendar and seasonal cultural traditions', icon: 'gallery' },
      { text: 'Mindfulness routines tied to early-morning winter rhythms', icon: 'video' },
    ],
  },
  {
    category: 'Real Estate',
    heroTitle: 'Transit-oriented housing corridors drive steady rental demand in metro suburbs',
    badge: { kind: 'video', text: '02:58' },
    image: makeEditorialThumb('civic', 'transit-housing'),
    subLinks: [
      { text: 'Rainwater harvesting mandates reshape new apartment blueprints', icon: 'gallery' },
      { text: 'Stamp-duty calculator guide for first-time homebuyers', icon: 'video' },
    ],
  },
];

export const VIDEO_TABS = {
  'Top News': {
    featured: {
      title: 'Border Infrastructure Audit: How All-Weather Tunnels Are Shortening Mountain Transit',
      meta: '186.2K views | 1 day ago',
      duration: '40:15',
      image: makeEditorialThumb('world', 'tunnel-infra'),
    },
    playlist: [
      { id: 'vt1', title: 'Supreme Court explains scope of economic quota within general pool', meta: '112.4K views | 5 hours ago', duration: '12:40', image: '/images/hero-civic-dome.jpg' },
      { id: 'vt2', title: 'Eastern border trade checkpoints expand automated customs clearance', meta: '73.4K views | 1 day ago', duration: '29:18', image: makeEditorialThumb('civic', 'border-customs') },
      { id: 'vt3', title: 'European energy ministers debate winter grid interconnects', meta: '9.5K views | 4 hours ago', duration: '11:43', image: makeEditorialThumb('world', 'eu-grid') },
    ],
  },
  World: {
    featured: {
      title: 'Global Shipping Corridors: Container Rates Steady After Canal Capacity Upgrade',
      meta: '94.1K views | 6 hours ago',
      duration: '18:22',
      image: makeEditorialThumb('world', 'shipping-lanes'),
    },
    playlist: [
      { id: 'vw1', title: 'Nordic wind-storage islands power winter peak demand', meta: '41.2K views | 12 hours ago', duration: '09:15', image: makeEditorialThumb('science', 'nordic-wind') },
      { id: 'vw2', title: 'Pacific observatory captures high-res exoplanet atmosphere spectrum', meta: '28.0K views | 1 day ago', duration: '07:50', image: makeEditorialThumb('science', 'exoplanet') },
      { id: 'vw3', title: 'UN urban resilience report highlights heat-action city blueprints', meta: '15.8K views | 2 days ago', duration: '14:05', image: makeEditorialThumb('world', 'urban-heat') },
    ],
  },
  Sports: {
    featured: {
      title: 'Tactical Breakdown: How India’s Pace Attack Exploited Morning Seam Movement',
      meta: '245.0K views | 3 hours ago',
      duration: '16:48',
      image: makeEditorialThumb('sports', 'pace-attack'),
    },
    playlist: [
      { id: 'vs1', title: 'Post-match presser: Skipper praises lower-order resilience', meta: '88.3K views | 4 hours ago', duration: '06:12', image: makeEditorialThumb('sports', 'presser') },
      { id: 'vs2', title: 'Grandmaster circuit: Teen prodigies dominate rapid tiebreaks', meta: '52.9K views | 1 day ago', duration: '11:30', image: makeEditorialThumb('sports', 'chess-rapid') },
      { id: 'vs3', title: 'Badminton Super 750 semifinal rally highlights', meta: '67.4K views | 1 day ago', duration: '08:05', image: makeEditorialThumb('sports', 'badminton-rally') },
    ],
  },
  Entertainment: {
    featured: {
      title: 'Sound Design Deep-Dive: Crafting Immersive Acoustic Scores for Period Cinema',
      meta: '63.7K views | 8 hours ago',
      duration: '21:10',
      image: makeEditorialThumb('entertainment', 'sound-design'),
    },
    playlist: [
      { id: 've1', title: 'Directors roundtable: Shooting long single-take sequences on location', meta: '44.5K views | 1 day ago', duration: '15:40', image: makeEditorialThumb('entertainment', 'directors-table') },
      { id: 've2', title: 'Classical fusion ensemble debuts archival raga recording', meta: '22.1K views | 2 days ago', duration: '09:22', image: makeEditorialThumb('entertainment', 'classical-fusion') },
      { id: 've3', title: 'Animation studio tour: Hand-painted frames meet modern compositing', meta: '31.9K views | 2 days ago', duration: '12:14', image: makeEditorialThumb('entertainment', 'animation-tour') },
    ],
  },
  Fitness: {
    featured: {
      title: '20-Minute Joint Mobility & Posture Flow for Desk-Based Professionals',
      meta: '129.8K views | 1 day ago',
      duration: '20:00',
      image: makeEditorialThumb('lifestyle', 'mobility-flow'),
    },
    playlist: [
      { id: 'vf1', title: 'Zone-2 cardio explained: Building aerobic stamina without burnout', meta: '54.1K views | 2 days ago', duration: '10:35', image: makeEditorialThumb('lifestyle', 'zone2-cardio') },
      { id: 'vf2', title: 'Winter hydration & electrolyte balance for morning runners', meta: '33.4K views | 3 days ago', duration: '06:45', image: makeEditorialThumb('lifestyle', 'hydration-runners') },
      { id: 'vf3', title: 'Physiotherapist checks common squat & deadlift form mistakes', meta: '47.2K views | 3 days ago', duration: '08:50', image: makeEditorialThumb('lifestyle', 'squat-form') },
    ],
  },
};

export const SCIENCE_RAIL = [
  { id: 'sc1', title: 'Archaeologists spend 18 months mapping Bronze Age trade seals along river basin', duration: '06:21', image: makeEditorialThumb('science', 'bronze-seals') },
  { id: 'sc2', title: 'Fossil bed discovery reveals three previously unknown feathered dinosaur species', duration: '05:50', image: '/images/thumb-science-fossil.jpg' },
  { id: 'sc3', title: 'How tiny nocturnal pollinators reshape alpine meadow biodiversity', duration: '04:26', image: makeEditorialThumb('science', 'pollinators') },
  { id: 'sc4', title: 'Study finds handwriting strengthens neural motor-memory pathways in young learners', duration: '05:21', image: makeEditorialThumb('science', 'neural-memory') },
  { id: 'sc5', title: 'Botanists verify 180-year-old heritage orchard tree still fruiting in hill town', duration: '05:05', image: makeEditorialThumb('science', 'heritage-orchard') },
  { id: 'sc6', title: 'Volunteers restore 10,000 native mangrove saplings along tidal estuary', duration: '04:35', image: makeEditorialThumb('science', 'mangrove-restore') },
];

export const SELECT_VISUAL_STORIES = [
  { id: 'sv1', title: 'Monsoon Architecture: Cities Rebuilt Around Water', image: '/images/select-water-cities.jpg' },
  { id: 'sv2', title: 'Inside Deep-Sea Robotics & Undersea Fiber Repair', image: makeEditorialThumb('tech', 'select-fiber', '2:3') },
  { id: 'sv3', title: 'Six Decades of Long-Term Value Investing Lessons', image: makeEditorialThumb('business', 'select-value', '2:3') },
  { id: 'sv4', title: 'High-Altitude Observatories Above the Cloud Line', image: '/images/select-observatory.jpg' },
  { id: 'sv5', title: 'Craft Guilds Keeping Centuries-Old Looms Alive', image: makeEditorialThumb('lifestyle', 'select-looms', '2:3') },
];

export const MANTRA_VIDEOS_RAIL = [
  { id: 'mv1', title: 'Morning breathwork & mindfulness practices gaining traction in workplaces', duration: '01:43', image: makeEditorialThumb('spiritual', 'breathwork') },
  { id: 'mv2', title: 'Philosophical commentaries on resilience from classical Sanskrit texts', duration: '03:18', image: makeEditorialThumb('spiritual', 'classical-texts') },
  { id: 'mv3', title: 'Architectural geometry behind ancient stepwell and temple acoustics', duration: '02:24', image: makeEditorialThumb('spiritual', 'temple-acoustics') },
  { id: 'mv4', title: 'How quiet morning routines reshape focus before digital notifications begin', duration: '02:56', image: makeEditorialThumb('spiritual', 'morning-focus') },
  { id: 'mv5', title: 'Guided 10-minute evening gratitude reflection for restful sleep', duration: '10:08', image: makeEditorialThumb('spiritual', 'evening-reflection') },
  { id: 'mv6', title: 'Winter solstice sky-watching & calendar traditions across regions', duration: '04:23', image: makeEditorialThumb('spiritual', 'solstice-sky') },
];

export const FOOTER_THREE_CARDS = [
  {
    title: 'TIMES OF NEW INDIA',
    links: [
      'About us', 'Create Your Own Ad', 'Terms of Use', 'Privacy policy',
      'Advertise with us', 'RSS', 'Newsletter', 'Feedback',
      'ePaper', 'Contact Us', 'Editorial Policy', 'Corrections',
    ],
  },
  {
    title: 'Living and Entertainment',
    links: [
      'Cricket Live', 'Lifestyle', 'Food News', 'TV & Streaming',
      'Travel Destinations', 'Cinema Reviews', 'Health+', 'Style Guide',
      'Tech Comparisons', 'Visual Stories',
    ],
  },
  {
    title: 'Services',
    links: [
      'Breaking News', 'Times Mobile', 'Gadgets Now', 'City News',
      'Weather Desk', 'Work with Us', 'Auto Portal', 'Home & Decor',
      'Wellness Hub', 'Archives',
    ],
  },
];

export const FOOTER_SIX_COL_SECTIONS = [
  {
    title: 'Hot on the Web',
    links: [
      'Parliament Session', 'Repo Rate Watch', 'Metro Phase 2', 'EV Battery Rules',
      'Gold Futures', 'Silver Outlook', 'Winter Travel Guide', 'Health Checklists',
      'Cricket Series', 'Test Scorecard', 'Film Panorama', 'Indie Theatre',
      'Solar Rooftop', 'Rail Freight', 'Stepwell Heritage', 'Millet Recipes',
      'Mobile Cameras', 'OLED Monitors', 'AI Careers', 'Urban Transit',
      'Stepwell Restoration', 'Sleep Science', 'Heritage Homestays', 'Rainwater Rules',
    ],
  },
  {
    title: 'Trending Topics',
    links: [
      'Chennai Weather', 'Bengaluru Metro', 'Top Stocks Today', 'Mumbai Coastal Road',
      'Delhi Air Quality', 'Constitutional Bench', 'Women Cricket', 'Grandmaster Chess',
      'Badminton Open', 'Hydrogen Rail', 'Mango Orchard', 'Mangrove Belt',
      'Exoplanet Spectrum', 'Data Centres', 'Privacy Sandbox', 'Postal Lockers',
      'Cyber Compliance', 'Customs Audit', 'Acoustic Scores', 'Zone-2 Cardio',
      'Homebuyer Stamp Duty', 'Winter Skincare', 'Filter Coffee', 'Solstice Calendar',
    ],
  },
  {
    title: 'Popular Categories',
    links: [
      'Headlines', 'India News', 'World News', 'Business News', 'Tech News', 'Cricket News',
      'Sports News', 'Entertainment', 'City News', 'Opinion', 'Education', 'Auto',
      'Travel', 'Lifestyle', 'Health', 'Science', 'Environment', 'Audio Briefings',
    ],
  },
];
