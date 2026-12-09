import React from 'react';
import HeroSection from '../components/hero/HeroSection';
import PortalSections from '../components/sections/PortalSections';
import ExtendedSections from '../components/sections/ExtendedSections';
import ComparisonWidget from '../components/sections/ComparisonWidget';

export default function HomePage({ audioRef }) {
  return (
    <>
      <HeroSection audioRef={audioRef} />
      <PortalSections />
      <ExtendedSections />
      <div className="double-dotted-divider" />
      <ComparisonWidget />
    </>
  );
}
