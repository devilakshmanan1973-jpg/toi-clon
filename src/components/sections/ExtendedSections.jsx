import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  GalleryMiniIcon,
  RedVideoCircleIcon,
  SquarePlayOutlineIcon,
} from '../common/Icons';
import { usePortal } from '../../context/PortalContext';
import { makeEditorialThumb } from '../../utils/editorialThumb';
import '../../styles/extended.css';

const TONI_PLUS_FALLBACK = [
  {
    id: 'np1',
    title: 'Inside the grid-scale battery storage boom reshaping peak power tariffs',
    image: makeEditorialThumb('tech', 'toni-battery-grid'),
  },
  {
    id: 'np2',
    title: 'Why mid-tier engineering campuses are outpacing metros in patent filings',
    image: makeEditorialThumb('civic', 'toni-patent-campuses'),
  },
  {
    id: 'np3',
    title: 'How independent grain cooperatives built direct-to-export digital ledgers',
    image: makeEditorialThumb('business', 'toni-grain-ledgers'),
  },
  {
    id: 'np4',
    title: 'Urban aquifers: The quiet revival of recharge wells across dry neighbourhoods',
    image: makeEditorialThumb('science', 'toni-urban-aquifers'),
  },
  {
    id: 'np5',
    title: 'Night freight corridors: Why rail logistics is reclaiming coastal container trade',
    image: makeEditorialThumb('world', 'toni-night-freight'),
  },
  {
    id: 'np6',
    title: 'Longevity clinics vs preventive primary care: Reading the clinical evidence',
    image: makeEditorialThumb('lifestyle', 'toni-longevity-care'),
  },
];

const WORLD_FALLBACK = {
  lead: {
    id: 'world-lead-1',
    kicker: 'Global Diplomacy',
    title: 'Maritime trade coalition finalizes digital customs corridor across 14 port hubs',
    synopsis:
      'Transport ministers approved unified electronic bills of lading designed to cut port turnaround delays by nearly a third.',
    image: makeEditorialThumb('world', 'world-maritime-hub'),
  },
  secondary: [
    {
      id: 'ws1',
      region: 'Europe',
      title: 'North Sea wind interconnectors clear final subsea cable safety testing',
      image: makeEditorialThumb('world', 'world-north-sea'),
    },
    {
      id: 'ws2',
      region: 'Americas',
      title: 'Regional transit agencies pilot unified contactless fare clearing across states',
      image: makeEditorialThumb('world', 'world-americas-fare'),
    },
    {
      id: 'ws3',
      region: 'Asia-Pacific',
      title: 'Semiconductor packaging hubs expand cleanroom apprenticeships for 2027 intake',
      image: makeEditorialThumb('tech', 'world-apac-chips'),
    },
    {
      id: 'ws4',
      region: 'Middle East',
      title: 'Solar-powered desalination plants hit record low per-litre energy cost',
      image: makeEditorialThumb('science', 'world-desalination'),
    },
  ],
  videos: [
    {
      id: 'wv1',
      title: 'Arctic shipping lane watch: Icebreaker escorts open early winter transit window',
      duration: '04:12',
      image: makeEditorialThumb('world', 'wv-arctic'),
    },
    {
      id: 'wv2',
      title: 'Inside Tokyo’s subterranean flood-diversion caverns during heavy typhoons',
      duration: '05:38',
      image: makeEditorialThumb('civic', 'wv-tokyo-flood'),
    },
    {
      id: 'wv3',
      title: 'European Parliament debates standardized repairability scores for home appliances',
      duration: '03:19',
      image: makeEditorialThumb('world', 'wv-eu-repair'),
    },
    {
      id: 'wv4',
      title: 'High-altitude telescope array captures wide-field infrared dust survey',
      duration: '06:04',
      image: makeEditorialThumb('science', 'wv-telescope'),
    },
  ],
  inFocusPills: [
    'Global Trade Corridors',
    'North Sea Grid Pact',
    'UN Climate Adaptation Fund',
    'Pacific Subsea Cables',
    'Semiconductor Supply',
    'Urban Heat Action',
    'Arctic Maritime Rules',
    'Space Debris Accord',
  ],
};

const SPORTS_FALLBACK = {
  cricket: {
    heading: 'Cricket',
    slug: 'cricket',
    lead: {
      id: 'sp-cricket-lead',
      title: 'Middle-order composure lifts India past 280 on lively seam-friendly track',
      image: '/images/thumb-cricket.jpg',
    },
    links: [
      'Bowling coach breaks down wobble-seam release angles after morning session',
      'Ranji Trophy round-up: Twin centuries anchor southern zone quarterfinal chase',
      'Women’s T20 series: Spin trio restricts visitors to under six an over',
      'Selection committee reviews workload windows ahead of three-format tour',
    ],
  },
  cricketVideos: {
    heading: 'Cricket Videos',
    lead: {
      id: 'sp-cv-lead',
      title: 'In-depth pitch report: Why variable bounce may decide third-day sessions',
      duration: '05:44',
      image: makeEditorialThumb('sports', 'cv-pitch-report'),
    },
    items: [
      {
        id: 'cv1',
        title: 'Net session drill: Playing late under angled floodlights',
        duration: '03:12',
        image: makeEditorialThumb('sports', 'cv-net-drill'),
      },
      {
        id: 'cv2',
        title: 'Classic fourth-day spells revisited with wicket-map graphics',
        duration: '07:20',
        image: makeEditorialThumb('sports', 'cv-spells'),
      },
      {
        id: 'cv3',
        title: 'Boundary fielding reflexes: How slip cordons train reaction speed',
        duration: '02:51',
        image: makeEditorialThumb('sports', 'cv-fielding'),
      },
    ],
  },
  international: {
    heading: 'International Sports',
    slug: 'sports',
    lead: {
      id: 'sp-intl-lead',
      title: 'Champions League tactical shift: High-press midfield traps reshape away ties',
      image: makeEditorialThumb('sports', 'intl-football'),
    },
    links: [
      'Grand Slam warm-up: Hardcourt pace metrics favour aggressive baseline returners',
      'World Chess circuit: Rapid tiebreaks elevate two teen contenders to top seed',
      'Formula 1 aero rules: Teams test active front-wing telemetry in winter sessions',
      'Badminton Super 750: Defensive retrieval wins 48-shot semifinal rally',
    ],
  },
};

const BUSINESS_FALLBACK = {
  id: 'business',
  title: 'Business',
  columns: [
    {
      heading: 'Markets & Economy',
      lead: {
        id: 'biz-mkt-lead',
        title: 'Banking and capital-goods stocks pace broad index gains on steady credit growth',
        image: makeEditorialThumb('business', 'biz-markets'),
      },
      links: [
        'Sovereign bond yields steady ahead of weekly liquidity auction',
        'Export orders show resilient momentum across precision engineering hubs',
        'Logistics freight index hits six-month high on festive restocking',
      ],
    },
    {
      heading: 'Startups & Enterprise',
      lead: {
        id: 'biz-st-lead',
        title: 'Industrial SaaS founders pivot toward verifiable energy-efficiency ROI',
        image: makeEditorialThumb('tech', 'biz-saas'),
      },
      links: [
        'Deep-tech hardware funds expand university spin-out fellowships',
        'Cross-border B2B payment rails cut settlement cycles for MSME suppliers',
        'Cold-chain warehousing attracts fresh institutional REIT allocations',
      ],
    },
    {
      heading: 'Personal Finance',
      lead: {
        id: 'biz-pf-lead',
        title: 'How laddered debt funds compare with fixed deposits after tax rules',
        image: makeEditorialThumb('business', 'biz-finance'),
      },
      links: [
        'Checklist for reviewing annual health insurance room-rent sublimits',
        'Index fund tracking error metrics explained for long-term savers',
        'Digital KYC updates: Avoiding freeze notices on dormant demat accounts',
      ],
    },
  ],
  railTitle: 'Business Spotlight',
  railItems: [
    {
      id: 'br1',
      title: 'Inside automated port cranes cutting container dwell time by 28%',
      badge: { kind: 'video', text: '04:15' },
      image: makeEditorialThumb('business', 'br-port-cranes'),
    },
    {
      id: 'br2',
      title: 'Why tier-2 retail malls are outperforming legacy high streets',
      badge: { kind: 'plus' },
      image: makeEditorialThumb('business', 'br-tier2-malls'),
    },
    {
      id: 'br3',
      title: 'Quarterly earnings tracker: Margins across auto ancillaries',
      badge: { kind: 'video', text: '03:08' },
      image: makeEditorialThumb('business', 'br-earnings'),
    },
    {
      id: 'br4',
      title: 'How solar component makers are localizing wafer supply chains',
      badge: { kind: 'video', text: '05:22' },
      image: makeEditorialThumb('tech', 'br-solar-wafers'),
    },
    {
      id: 'br5',
      title: 'Credit card reward devaluations: What frequent flyers should watch',
      badge: { kind: 'plus' },
      image: makeEditorialThumb('business', 'br-cards'),
    },
    {
      id: 'br6',
      title: 'Inside regional spice exporters adopting blockchain batch traceability',
      badge: { kind: 'video', text: '02:54' },
      image: makeEditorialThumb('business', 'br-spice-export'),
    },
  ],
};

const AUTO_FALLBACK = {
  id: 'auto',
  title: 'Auto',
  tickers: [],
  columns: [
    {
      heading: 'Car News',
      lead: {
        id: 'auto-car-lead',
        title: 'Compact hybrid SUVs gain ground as urban buyers weigh real-world fuel economy',
        image: makeEditorialThumb('auto', 'auto-hybrid-suv'),
      },
      links: [
        'Updated safety rating protocol adds pedestrian automatic braking tests',
        'All-wheel-drive touring wagon previews modular roof-rack architecture',
        'Winter cabin pre-conditioning features trickle down to sub-₹15 lakh trims',
      ],
    },
    {
      heading: 'Two-Wheelers',
      lead: {
        id: 'auto-2w-lead',
        title: 'Mid-capacity scramblers balance highway refinement with gravel poise',
        image: makeEditorialThumb('auto', 'auto-scrambler'),
      },
      links: [
        'Swappable scooter battery stations cross 1,200 metro transit kiosks',
        'ABS calibration updates rolled out for commuter 160cc motorcycles',
        'Tubeless spoke wheels become standard option on adventure tourers',
      ],
    },
    {
      heading: 'EVs & Mobility',
      lead: {
        id: 'auto-ev-lead',
        title: 'Highway 350 kW fast-charging plazas add shaded solar canopies and lounges',
        image: makeEditorialThumb('auto', 'auto-fast-charge'),
      },
      links: [
        'LFP battery thermal management improves cold-morning range consistency',
        'Unified EV charging roaming app links 18 regional network operators',
        'Commercial electric cargo vans target zero-emission downtown deliveries',
      ],
    },
  ],
  railTitle: 'Auto Reviews & First Drives',
  railItems: [
    {
      id: 'ar1',
      title: 'First Drive: 600 km real-world highway range test in the Apex EV Tourer',
      badge: { kind: 'video', text: '09:18' },
      image: '/images/thumb-auto-ev.jpg',
    },
    {
      id: 'ar2',
      title: 'Gallery: 12 cockpit and switchgear details inside the new Alpine GT',
      badge: { kind: 'gallery', text: '12' },
      image: makeEditorialThumb('auto', 'ar-alpine-gt'),
    },
    {
      id: 'ar3',
      title: 'Track verdict: Dual-motor torque vectoring tested in wet conditions',
      badge: { kind: 'video', text: '06:40' },
      image: makeEditorialThumb('auto', 'ar-torque-track'),
    },
    {
      id: 'ar4',
      title: 'City commuter shootout: 3 electric scooters tested over speed bumps',
      badge: { kind: 'video', text: '07:05' },
      image: makeEditorialThumb('auto', 'ar-scooter-test'),
    },
    {
      id: 'ar5',
      title: 'Long-term log: 15,000 km monsoon reliability report on the Nomad 4x4',
      badge: { kind: 'gallery', text: '8' },
      image: makeEditorialThumb('auto', 'ar-nomad-4x4'),
    },
    {
      id: 'ar6',
      title: 'Headlamp beam comparison: Matrix LED vs projector units on unlit roads',
      badge: { kind: 'video', text: '04:33' },
      image: makeEditorialThumb('auto', 'ar-headlamp'),
    },
  ],
};

function storyUrl(item, fallbackQuery) {
  if (item?.slug || item?.id) return `/article/${item.slug || item.id}`;
  return `/search?q=${encodeURIComponent(fallbackQuery || item?.title || '')}`;
}

function MediaBadge({ badge }) {
  if (!badge) return null;
  if (badge.kind === 'plus') {
    return (
      <span className="toni-plus-thumb-badge" aria-label="Subscriber story">
        +
      </span>
    );
  }
  if (badge.kind === 'gallery') {
    return (
      <span className="badge-video-red">
        <GalleryMiniIcon size={12} />
        <span>{badge.text}</span>
      </span>
    );
  }
  return (
    <span className="badge-video-dark">
      <RedVideoCircleIcon size={12} />
      <span>{badge.text}</span>
    </span>
  );
}

function CapsuleStrip({ label, pills }) {
  const trackRef = useRef(null);

  const scrollTrack = (dir) => {
    if (!trackRef.current) return;
    trackRef.current.scrollBy({ left: dir * 220, behavior: 'smooth' });
  };

  return (
    <div className="capsule-strip" aria-label={label}>
      <span className="capsule-strip__label">{label}</span>
      <div ref={trackRef} className="capsule-strip__track">
        {pills.map((pill) => (
          <Link
            key={pill}
            to={`/search?q=${encodeURIComponent(pill)}`}
            className="capsule-pill"
          >
            {pill}
          </Link>
        ))}
      </div>
      <div className="carousel-arrows">
        <button
          type="button"
          className="circle-arrow-btn"
          aria-label={`Scroll ${label} left`}
          onClick={() => scrollTrack(-1)}
        >
          <ChevronLeftIcon size={14} />
        </button>
        <button
          type="button"
          className="circle-arrow-btn"
          aria-label={`Scroll ${label} right`}
          onClick={() => scrollTrack(1)}
        >
          <ChevronRightIcon size={14} />
        </button>
      </div>
    </div>
  );
}

function ColumnLeadList({ heading, slug, lead, links, isSubheading = false }) {
  return (
    <div>
      <Link
        to={`/section/${slug || 'india'}?sub=${encodeURIComponent(heading)}`}
        className={`section-heading ${isSubheading ? 'section-heading--sub' : ''}`}
        style={{ marginBottom: '12px' }}
      >
        <span>{heading}</span>
        <ChevronRightIcon size={15} />
      </Link>
      <Link
        to={storyUrl(lead, lead.title)}
        className="cat-col-list__lead"
        style={{ display: 'block' }}
      >
        <div className="cat-col-list__thumb">
          <img
            src={lead.image}
            alt={lead.title}
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = '/images/hero-civic-dome.jpg';
            }}
          />
        </div>
        <div className="cat-col-list__lead-title">{lead.title}</div>
      </Link>
      {links.map((item) => {
        const isObj = typeof item === 'object' && item !== null;
        const text = isObj ? item.title : item;
        return (
          <Link
            key={isObj ? item.id : text}
            to={storyUrl(isObj ? item : null, text)}
            className="cat-col-list__item"
          >
            {text}
          </Link>
        );
      })}
    </div>
  );
}

function CategorySplitSection({ data }) {
  return (
    <section id={data.id} aria-label={data.title}>
      <div className="section-header-row">
        <Link to={`/section/${data.id}`} className="section-heading">
          <span>{data.title}</span>
          <ChevronRightIcon size={18} />
        </Link>

        {data.tickers.length > 0 && (
          <div className="market-tickers-row" aria-label="Market summary">
            {data.tickers.map((t) => (
              <Link
                key={t.label}
                to={`/section/business?sub=${encodeURIComponent(t.label)}`}
                className="market-ticker-chip"
              >
                <span>{t.label}</span>
                <strong>{t.value}</strong>
                <span className="market-ticker-chip__delta">{t.delta}</span>
              </Link>
            ))}
          </div>
        )}
      </div>

      <div className="three-col-grid">
        {data.columns.map((col) => (
          <ColumnLeadList
            key={col.heading}
            heading={col.heading}
            slug={data.id}
            lead={col.lead}
            links={col.links}
            isSubheading
          />
        ))}
      </div>

      <div className="subrail-block">
        <div className="section-header-row">
          <Link
            to={`/section/${data.id}`}
            className="section-heading section-heading--sub"
            style={{ marginBottom: 0 }}
          >
            <span>{data.railTitle}</span>
            <ChevronRightIcon size={15} />
          </Link>
        </div>
        <div className="six-col-rail">
          {data.railItems.map((item) => (
            <Link key={item.id} to={storyUrl(item, item.title)}>
              <div className="rail-card__media">
                <img
                  src={item.image}
                  alt={item.title}
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = '/images/thumb-bullion.jpg';
                  }}
                />
                <MediaBadge badge={item.badge} />
              </div>
              <div className="rail-card__title">{item.title}</div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function ExtendedSections() {
  const { homeData, tickers, cricketLiveBadge } = usePortal();

  const toniPlusRail =
    homeData?.sections?.toniPlus?.length >= 6
      ? homeData.sections.toniPlus.slice(0, 6)
      : TONI_PLUS_FALLBACK;

  const worldLive = homeData?.sections?.world || [];
  const worldLead = worldLive[0]
    ? {
        id: worldLive[0].id,
        slug: worldLive[0].slug,
        kicker: (worldLive[0].subCategory || 'Global Diplomacy').replace(/-/g, ' '),
        title: worldLive[0].title,
        synopsis: worldLive[0].synopsis,
        image: worldLive[0].image || WORLD_FALLBACK.lead.image,
      }
    : WORLD_FALLBACK.lead;

  const worldSecondary =
    worldLive.length >= 5
      ? worldLive.slice(1, 5).map((s, idx) => ({
          id: s.id,
          slug: s.slug,
          region: s.subCategory || WORLD_FALLBACK.secondary[idx].region,
          title: s.title,
          image: s.image || WORLD_FALLBACK.secondary[idx].image,
        }))
      : WORLD_FALLBACK.secondary;

  const worldVideos =
    worldLive.length >= 9
      ? worldLive.slice(5, 9).map((s, idx) => ({
          id: s.id,
          slug: s.slug,
          title: s.title,
          duration: s.badgeText || WORLD_FALLBACK.videos[idx].duration,
          image: s.image || WORLD_FALLBACK.videos[idx].image,
        }))
      : WORLD_FALLBACK.videos;

  const cricketLive = homeData?.sections?.cricket || [];
  const sportsLive = homeData?.sections?.sports || [];

  const sportsData = {
    liveBadge: cricketLiveBadge,
    cricket: cricketLive.length >= 5
      ? {
          heading: 'Cricket',
          slug: 'cricket',
          lead: {
            id: cricketLive[0].id,
            slug: cricketLive[0].slug,
            title: cricketLive[0].title,
            image: cricketLive[0].image || '/images/thumb-cricket.jpg',
          },
          links: cricketLive.slice(1, 5),
        }
      : SPORTS_FALLBACK.cricket,
    cricketVideos: SPORTS_FALLBACK.cricketVideos,
    international: sportsLive.length >= 5
      ? {
          heading: 'International Sports',
          slug: 'sports',
          lead: {
            id: sportsLive[0].id,
            slug: sportsLive[0].slug,
            title: sportsLive[0].title,
            image: sportsLive[0].image || SPORTS_FALLBACK.international.lead.image,
          },
          links: sportsLive.slice(1, 5),
        }
      : SPORTS_FALLBACK.international,
  };

  const bizLive = homeData?.sections?.business || [];
  const businessData = {
    id: 'business',
    title: 'Business',
    tickers,
    columns: BUSINESS_FALLBACK.columns.map((col, idx) => {
      const slice = bizLive.slice(idx * 4, idx * 4 + 4);
      if (slice.length >= 4) {
        return {
          heading: col.heading,
          lead: {
            id: slice[0].id,
            slug: slice[0].slug,
            title: slice[0].title,
            image: slice[0].image || col.lead.image,
          },
          links: slice.slice(1, 4),
        };
      }
      return col;
    }),
    railTitle: BUSINESS_FALLBACK.railTitle,
    railItems: BUSINESS_FALLBACK.railItems,
  };

  const autoLive = homeData?.sections?.auto || [];
  const autoData = {
    ...AUTO_FALLBACK,
    columns: AUTO_FALLBACK.columns.map((col, idx) => {
      const slice = autoLive.slice(idx * 4, idx * 4 + 4);
      if (slice.length >= 4) {
        return {
          heading: col.heading,
          lead: {
            id: slice[0].id,
            slug: slice[0].slug,
            title: slice[0].title,
            image: slice[0].image || col.lead.image,
          },
          links: slice.slice(1, 4),
        };
      }
      return col;
    }),
  };

  return (
    <>
      <div className="double-dotted-divider" />

      {/* 1. TONI+ Stories+ 6-Card Rail */}
      <section id="toni-plus" aria-label="TONI Plus Stories">
        <div className="section-header-row">
          <Link to="/section/toni-plus" className="section-heading">
            <span>TONI+ Stories</span>
            <span className="toni-plus-circle" aria-hidden="true">
              +
            </span>
            <ChevronRightIcon size={18} />
          </Link>
        </div>
        <div className="six-col-rail">
          {toniPlusRail.map((item) => (
            <Link key={item.id} to={storyUrl(item, item.title)}>
              <div className="rail-card__media">
                <img src={item.image} alt={item.title} />
                <span className="toni-plus-thumb-badge" aria-label="Subscriber story">
                  +
                </span>
              </div>
              <div className="rail-card__title">{item.title}</div>
            </Link>
          ))}
        </div>
      </section>

      <div className="double-dotted-divider" />

      {/* 2. World (Lead + Secondary Grid + World Videos 4-Card Strip + In Focus Capsule Strip) */}
      <section id="world" aria-label="World News">
        <div className="section-header-row">
          <Link to="/section/world" className="section-heading">
            <span>World</span>
            <ChevronRightIcon size={18} />
          </Link>
        </div>

        <div className="world-top-grid">
          <Link to={storyUrl(worldLead, worldLead.title)} className="world-lead-card">
            <div className="world-lead-card__media">
              <img
                src={worldLead.image}
                alt={worldLead.title}
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = '/images/thumb-diplomacy.jpg';
                }}
              />
            </div>
            <span className="world-lead-card__kicker">{worldLead.kicker}</span>
            <h3 className="world-lead-card__title">{worldLead.title}</h3>
            <p className="world-lead-card__synopsis">{worldLead.synopsis}</p>
          </Link>

          <div className="world-secondary-grid">
            {worldSecondary.map((story) => (
              <Link key={story.id} to={storyUrl(story, story.title)} className="world-sec-card">
                <div className="world-sec-card__media">
                  <img
                    src={story.image}
                    alt={story.title}
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = '/images/thumb-diplomacy.jpg';
                    }}
                  />
                </div>
                <div className="world-sec-card__region">{story.region}</div>
                <div className="world-sec-card__title">{story.title}</div>
              </Link>
            ))}
          </div>
        </div>

        <div className="subrail-block">
          <div className="section-header-row">
            <Link
              to="/section/world?sub=Videos"
              className="section-heading section-heading--sub"
              style={{ marginBottom: 0 }}
            >
              <span>World Videos</span>
              <ChevronRightIcon size={15} />
            </Link>
          </div>

          <div className="four-col-strip">
            {worldVideos.map((vid) => (
              <Link key={vid.id} to={storyUrl(vid, vid.title)}>
                <div className="rail-card__media">
                  <img
                    src={vid.image}
                    alt={vid.title}
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = '/images/thumb-diplomacy.jpg';
                    }}
                  />
                  <span className="badge-video-red">
                    <SquarePlayOutlineIcon size={12} />
                    <span>{vid.duration}</span>
                  </span>
                </div>
                <div className="rail-card__title">{vid.title}</div>
              </Link>
            ))}
          </div>
        </div>

        <CapsuleStrip label="In Focus" pills={WORLD_FALLBACK.inFocusPills} />
      </section>

      <div className="double-dotted-divider" />

      {/* 3. Sports (Cricket + Cricket Videos + International Sports 3-Col Layout) */}
      <section id="sports" aria-label="Sports">
        <div className="section-header-row">
          <Link to="/section/sports" className="section-heading">
            <span>Sports</span>
            <ChevronRightIcon size={18} />
          </Link>

          <Link to="/live-tv" className="sports-live-pill">
            <span className="sports-live-pill__dot" aria-hidden="true" />
            <span>{sportsData.liveBadge}</span>
          </Link>
        </div>

        <div className="three-col-grid">
          <ColumnLeadList
            heading={sportsData.cricket.heading}
            slug={sportsData.cricket.slug}
            lead={sportsData.cricket.lead}
            links={sportsData.cricket.links}
            isSubheading
          />

          <div>
            <Link
              to="/section/cricket"
              className="section-heading section-heading--sub"
              style={{ marginBottom: '12px' }}
            >
              <span>{sportsData.cricketVideos.heading}</span>
              <ChevronRightIcon size={15} />
            </Link>

            <Link
              to={`/search?q=${encodeURIComponent(sportsData.cricketVideos.lead.title)}`}
              className="cat-col-list__lead"
              style={{ display: 'block' }}
            >
              <div className="cat-col-list__thumb">
                <img
                  src={sportsData.cricketVideos.lead.image}
                  alt={sportsData.cricketVideos.lead.title}
                />
                <span className="badge-video-dark">
                  <RedVideoCircleIcon size={14} />
                  <span>{sportsData.cricketVideos.lead.duration}</span>
                </span>
              </div>
              <div className="cat-col-list__lead-title">
                {sportsData.cricketVideos.lead.title}
              </div>
            </Link>

            <div className="sports-video-mini-list">
              {sportsData.cricketVideos.items.map((vid) => (
                <Link
                  key={vid.id}
                  to={`/search?q=${encodeURIComponent(vid.title)}`}
                  className="sports-video-mini"
                >
                  <div className="sports-video-mini__thumb">
                    <img src={vid.image} alt={vid.title} />
                    <span
                      className="badge-video-dark"
                      style={{ fontSize: '10px', padding: '2px 5px 2px 3px' }}
                    >
                      <RedVideoCircleIcon size={11} />
                      <span>{vid.duration}</span>
                    </span>
                  </div>
                  <div className="sports-video-mini__title">{vid.title}</div>
                </Link>
              ))}
            </div>
          </div>

          <ColumnLeadList
            heading={sportsData.international.heading}
            slug={sportsData.international.slug}
            lead={sportsData.international.lead}
            links={sportsData.international.links}
            isSubheading
          />
        </div>
      </section>

      <div className="double-dotted-divider" />

      {/* 4. Business Section */}
      <CategorySplitSection data={businessData} />

      <div className="double-dotted-divider" />

      {/* 5. Auto Section */}
      <CategorySplitSection data={autoData} />
    </>
  );
}
