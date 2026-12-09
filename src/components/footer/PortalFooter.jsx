import React from 'react';
import { Link } from 'react-router-dom';
import { FOOTER_SIX_COL_SECTIONS, FOOTER_THREE_CARDS } from '../../data/portalData';
import { slugifyClient } from '../../context/PortalContext';
import { SocialCircleIcon } from '../common/Icons';
import '../../styles/extended.css';

const EXPLORE_GLOBE_LINKS = [
  'Mumbai', 'Delhi', 'Bengaluru', 'Chennai', 'Hyderabad', 'Kolkata',
  'Pune', 'Ahmedabad', 'Jaipur', 'Kochi', 'Lucknow', 'Chandigarh',
  'US Edition', 'UK & Europe', 'Middle East', 'Singapore', 'Australia', 'South Asia',
];

const FOOTER_BOTTOM_SECTIONS = [
  {
    title: 'Trending Videos',
    links: [
      'Border Tunnel Infrastructure Audit',
      'Green Hydrogen Freight Rail Trials',
      'IND vs SA Morning Seam Breakdown',
      'Coastal Permeable Roads Demo',
      'RBI Liquidity Briefing Explained',
      'Stepwell Restoration Documentary',
      'North Sea Subsea Wind Interconnects',
      'Tokyo Subterranean Flood Caverns',
      'Apex EV Tourer 600 km Range Test',
      'Zone-2 Cardio Desk Mobility Flow',
      'Sound Design in Period Cinema',
      'Matrix LED Headlamp Road Shootout',
    ],
  },
  {
    title: 'Latest News',
    links: [
      'Constitutional Bench reviews quota ceiling compliance timelines',
      'Maritime coalition approves electronic bills of lading across 14 ports',
      'Urban rail authority wraps airport express overnight signalling trials',
      'On-device AI accelerators reshape flagship smartphone camera pipelines',
      'Solid-state silicon anodes push thin handsets past 6,000 mAh',
      'Banking and capital-goods stocks lead broad market gains',
      'Middle-order composure lifts India past 280 on seam-friendly track',
      'Solar rooftop subsidy portal passes two million verified filings',
      'Compact hybrid SUVs gain ground among urban commuters',
      'Semiconductor packaging hubs expand 2027 cleanroom apprenticeships',
      'Laddered debt funds vs fixed deposits under updated tax slabs',
      'Automated luggage scanning expands across 18 railway junctions',
    ],
  },
];

const CITY_SET = new Set([
  'Mumbai', 'Delhi', 'Bengaluru', 'Chennai', 'Hyderabad', 'Kolkata',
  'Pune', 'Ahmedabad', 'Jaipur', 'Kochi', 'Lucknow', 'Chandigarh',
]);

function resolveFooterPath(label) {
  if (CITY_SET.has(label)) return `/city/${slugifyClient(label)}`;
  const lower = label.toLowerCase();
  if (lower === 'epaper') return '/epaper';
  if (lower.includes('live') || lower === 'breaking news') return '/live-tv';
  if (lower.includes('india')) return '/section/india';
  if (lower.includes('world') || lower.includes('edition') || lower.includes('europe') || lower.includes('middle east') || lower.includes('asia') || lower.includes('singapore') || lower.includes('australia')) return '/section/world';
  if (lower.includes('business') || lower.includes('repo') || lower.includes('stock') || lower.includes('gold') || lower.includes('silver')) return '/section/business';
  if (lower.includes('tech') || lower.includes('gadget')) return '/section/tech';
  if (lower.includes('cricket')) return '/section/cricket';
  if (lower.includes('sports')) return '/section/sports';
  if (lower.includes('entertainment') || lower.includes('cinema') || lower.includes('tv')) return '/section/entertainment';
  if (lower.includes('auto')) return '/section/auto';
  if (lower.includes('travel')) return '/section/travel';
  if (lower.includes('lifestyle') || lower.includes('health') || lower.includes('food') || lower.includes('style') || lower.includes('wellness')) return '/section/lifestyle';
  if (lower.includes('science')) return '/section/science';
  if (lower.includes('city')) return '/section/city';
  return `/search?q=${encodeURIComponent(label)}`;
}

function FooterLinkGrid({ links, cardClassName }) {
  return (
    <div className={`footer-card ${cardClassName}`}>
      {links.map((link) => (
        <Link key={link} to={resolveFooterPath(link)} className="footer-link">
          {link}
        </Link>
      ))}
    </div>
  );
}

export default function PortalFooter() {
  return (
    <footer className="footer-wrapper" id="footer">
      <div className="double-dotted-divider" />

      <div>
        <h3 className="footer-section-title">
          Explore Every Corner <span className="footer-title-sep" aria-hidden="true">|</span>{' '}
          Across The Globe
        </h3>
        <FooterLinkGrid links={EXPLORE_GLOBE_LINKS} cardClassName="footer-card--six-col" />
      </div>

      <div className="footer-three-col-grid">
        {FOOTER_THREE_CARDS.map((group) => (
          <div key={group.title}>
            <h3 className="footer-section-title">{group.title}</h3>
            <FooterLinkGrid links={group.links} cardClassName="footer-card--two-col" />
          </div>
        ))}
      </div>

      {FOOTER_SIX_COL_SECTIONS.map((section) => (
        <div key={section.title}>
          <h3 className="footer-section-title">{section.title}</h3>
          <FooterLinkGrid links={section.links} cardClassName="footer-card--six-col" />
        </div>
      ))}

      {FOOTER_BOTTOM_SECTIONS.map((section) => (
        <div key={section.title}>
          <h3 className="footer-section-title">{section.title}</h3>
          <FooterLinkGrid links={section.links} cardClassName="footer-card--three-col" />
        </div>
      ))}

      <div className="footer-bottom-bar">
        <p className="footer-bottom-copy">
          Copyright © 2026 Times of New India. Dynamic editorial news portal backed by SQLite
          persistence, live weather &amp; RSS news feeds.
        </p>
        <div className="footer-follow-row">
          <span className="footer-follow-label">Follow Us On</span>
          {['fb', 'x', 'rss', 'yt', 'ig', 'in', 'tg', 'wiki'].map((s) => (
            <Link key={s} to="/section/videos" aria-label={`Follow on ${s}`}>
              <SocialCircleIcon type={s} />
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}
