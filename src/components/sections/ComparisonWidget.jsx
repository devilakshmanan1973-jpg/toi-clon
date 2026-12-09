import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ChevronLeftIcon, ChevronRightIcon } from '../common/Icons';
import { makeEditorialThumb } from '../../utils/editorialThumb';
import '../../styles/extended.css';

const TECH_COLUMN_DATA = {
  heading: 'Technology',
  lead: {
    id: 'tech-comp-lead',
    title: 'On-device AI accelerators transform flagship smartphone camera pipelines',
    image: '/images/thumb-tech-npu.jpg',
  },
  headlines: [
    'Solid-state silicon anodes push thin phones past 6,000 mAh capacity',
    'Wi-Fi 7 mesh routers drop below ₹15,000 as multi-gigabit fiber expands',
    'Open-standard satellite SOS messaging rolls out across regional carriers',
  ],
};

const COMPARISON_PAIRS = [
  {
    id: 'flagships',
    label: 'Flagships',
    left: {
      brand: 'Apex',
      name: 'Apex Pro 16',
      price: '₹84,999',
      seed: 'apex-pro-16',
      display: '6.7" LTPO',
      chipset: 'SD 8 Gen 4',
      battery: '5,500 mAh',
    },
    right: {
      brand: 'Nova',
      name: 'Nova Ultra S26',
      price: '₹89,999',
      seed: 'nova-ultra-s26',
      display: '6.8" AMOLED',
      chipset: 'Dimensity 9400',
      battery: '5,400 mAh',
    },
  },
  {
    id: 'camera-pro',
    label: 'Camera Pro',
    left: {
      brand: 'Lumina',
      name: 'Lumina X200 Pro',
      price: '₹79,999',
      seed: 'lumina-x200',
      display: '6.78" 120Hz',
      chipset: '200MP Tele',
      battery: '5,800 mAh',
    },
    right: {
      brand: 'Pixelis',
      name: 'Pixelis 10 Pro',
      price: '₹94,999',
      seed: 'pixelis-10-pro',
      display: '6.7" Actua',
      chipset: 'Tensor G5',
      battery: '5,100 mAh',
    },
  },
  {
    id: 'value-5g',
    label: 'Value 5G',
    left: {
      brand: 'Nordic',
      name: 'Nordic Ace 5',
      price: '₹34,999',
      seed: 'nordic-ace-5',
      display: '6.74" 1.5K',
      chipset: 'SD 7+ Gen 4',
      battery: '6,000 mAh',
    },
    right: {
      brand: 'Volt',
      name: 'Volt Edge GT',
      price: '₹36,499',
      seed: 'volt-edge-gt',
      display: '6.67" 144Hz',
      chipset: 'Dimensity 8400',
      battery: '5,500 mAh',
    },
  },
];

const LATEST_MOBILES = [
  {
    id: 'mob-1',
    name: 'Zenith Fold 7',
    status: 'Upcoming',
    price: '₹1,39,999',
    score: '8.9',
    seed: 'zenith-fold-7',
    specs: ['7.9" Fold', 'SD 8 Gen 4', '4,900 mAh'],
  },
  {
    id: 'mob-2',
    name: 'Apex Pro 16',
    status: 'New Launch',
    price: '₹84,999',
    score: '9.2',
    seed: 'apex-pro-16',
    specs: ['6.7" LTPO', '50MP OIS', '5,500 mAh'],
  },
  {
    id: 'mob-3',
    name: 'Aura Lite 5G',
    status: 'New Launch',
    price: '₹24,999',
    score: '8.5',
    seed: 'aura-lite-5g',
    specs: ['6.6" AMOLED', '108MP', '5,200 mAh'],
  },
  {
    id: 'mob-4',
    name: 'Titan Neo X',
    status: 'Rumoured',
    price: '₹42,999',
    score: '8.7',
    seed: 'titan-neo-x',
    specs: ['6.78" 144Hz', 'IP69', '6,100 mAh'],
  },
];

function PhoneMockup({ seed, size = 'md' }) {
  return (
    <div className={`phone-mockup ${size === 'sm' ? 'phone-mockup--sm' : ''}`} aria-hidden="true">
      <span className="phone-mockup__notch" />
      <img src={makeEditorialThumb('tech', seed, '2:3')} alt="" />
    </div>
  );
}

export default function ComparisonWidget() {
  const navigate = useNavigate();
  const [pairIdx, setPairIdx] = useState(0);

  const activePair = COMPARISON_PAIRS[pairIdx];
  const specRows = [
    { label: 'Display', left: activePair.left.display, right: activePair.right.display },
    { label: 'Chipset', left: activePair.left.chipset, right: activePair.right.chipset },
    { label: 'Battery', left: activePair.left.battery, right: activePair.right.battery },
  ];

  const handleStep = (delta) => {
    setPairIdx((prev) => (prev + delta + COMPARISON_PAIRS.length) % COMPARISON_PAIRS.length);
  };

  return (
    <section
      id="tech-comparison"
      className="comparison-three-col"
      aria-label="Technology, Device Comparison and Latest Mobiles"
    >
      {/* Left Column: Technology */}
      <div className="comparison-col">
        <div className="col-header-row">
          <Link to="/section/tech" className="section-heading">
            <span>{TECH_COLUMN_DATA.heading}</span>
            <ChevronRightIcon size={16} />
          </Link>
        </div>

        <Link
          to={`/search?q=${encodeURIComponent(TECH_COLUMN_DATA.lead.title)}`}
          className="cat-col-list__lead"
          style={{ display: 'block' }}
        >
          <div className="cat-col-list__thumb">
            <img src={TECH_COLUMN_DATA.lead.image} alt={TECH_COLUMN_DATA.lead.title} />
          </div>
          <div className="cat-col-list__lead-title">{TECH_COLUMN_DATA.lead.title}</div>
        </Link>

        {TECH_COLUMN_DATA.headlines.map((headline) => (
          <Link
            key={headline}
            to={`/search?q=${encodeURIComponent(headline)}`}
            className="cat-col-list__item"
          >
            {headline}
          </Link>
        ))}
      </div>

      {/* Center Column: Interactive Side-by-Side Comparison */}
      <div className="comparison-col">
        <div className="col-header-row">
          <Link to="/section/gadgets-now" className="section-heading">
            <span>Comparison</span>
            <ChevronRightIcon size={16} />
          </Link>

          <div className="carousel-arrows">
            <button
              type="button"
              className="circle-arrow-btn"
              aria-label="Previous comparison pair"
              onClick={() => handleStep(-1)}
            >
              <ChevronLeftIcon size={14} />
            </button>
            <button
              type="button"
              className="circle-arrow-btn"
              aria-label="Next comparison pair"
              onClick={() => handleStep(1)}
            >
              <ChevronRightIcon size={14} />
            </button>
          </div>
        </div>

        <div className="comparison-card">
          <div className="comparison-pair-tabs" role="tablist" aria-label="Device comparison pairs">
            {COMPARISON_PAIRS.map((pair, idx) => (
              <button
                key={pair.id}
                type="button"
                role="tab"
                id={`comp-tab-${pair.id}`}
                aria-selected={idx === pairIdx}
                aria-controls={`comp-panel-${pair.id}`}
                className={`comparison-pair-tab ${
                  idx === pairIdx ? 'comparison-pair-tab--active' : ''
                }`}
                onClick={() => setPairIdx(idx)}
              >
                {pair.label}
              </button>
            ))}
          </div>

          <div
            id={`comp-panel-${activePair.id}`}
            role="tabpanel"
            aria-labelledby={`comp-tab-${activePair.id}`}
            className="comparison-arena"
          >
            {[activePair.left, activePair.right].map((device) => (
              <div key={device.name} className="comparison-device">
                <div className="comparison-device__frame">
                  <PhoneMockup seed={device.seed} />
                </div>
                <span className="comparison-device__brand">{device.brand}</span>
                <div className="comparison-device__name">{device.name}</div>
                <span className="comparison-device__price">{device.price}</span>
              </div>
            ))}
            <span className="comparison-vs-badge" aria-hidden="true">
              VS
            </span>
          </div>

          <div className="comparison-specs" aria-label="Key specifications comparison">
            {specRows.map((row) => (
              <div key={row.label} className="comparison-spec-row">
                <span className="comparison-spec-row__val">{row.left}</span>
                <span className="comparison-spec-row__label">{row.label}</span>
                <span className="comparison-spec-row__val comparison-spec-row__val--right">
                  {row.right}
                </span>
              </div>
            ))}
          </div>

          <button
            type="button"
            className="comparison-cta-btn"
            onClick={() =>
              navigate(`/section/gadgets-now?sub=${encodeURIComponent(activePair.left.name)}`)
            }
          >
            <span>Compare Now</span>
            <ChevronRightIcon size={14} />
          </button>
        </div>
      </div>

      {/* Right Column: Latest Mobiles */}
      <div className="comparison-col comparison-col--mobiles">
        <div className="col-header-row">
          <Link to="/section/gadgets-now" className="section-heading">
            <span>Latest Mobiles</span>
            <ChevronRightIcon size={16} />
          </Link>
        </div>

        <div className="latest-mobiles-list">
          {LATEST_MOBILES.map((mobile) => (
            <button
              key={mobile.id}
              type="button"
              className="latest-mobile-card"
              onClick={() =>
                navigate(`/search?q=${encodeURIComponent(mobile.name)}`)
              }
            >
              <div className="latest-mobile-card__thumb">
                <PhoneMockup seed={mobile.seed} size="sm" />
              </div>
              <div className="latest-mobile-card__body">
                <div className="latest-mobile-card__top">
                  <span className="latest-mobile-card__name">{mobile.name}</span>
                  <span className="mobile-score-badge" aria-label={`Score ${mobile.score} out of 10`}>
                    {mobile.score}
                  </span>
                </div>
                <div className="latest-mobile-card__meta">
                  <span className="latest-mobile-card__price">{mobile.price}</span>
                  <span className="latest-mobile-card__status">{mobile.status}</span>
                </div>
                <div className="latest-mobile-card__pills">
                  {mobile.specs.map((spec) => (
                    <span key={spec} className="spec-pill">
                      {spec}
                    </span>
                  ))}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
