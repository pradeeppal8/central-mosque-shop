import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import RamadanHero from '../components/RamadanHero';
import InfoCards from '../components/InfoCards';
import CommunitySection from '../components/CommunitySection';
import EventsSlider from '../components/EventsSlider';
import CulturalProgrammes from '../components/CulturalProgrammes';
import RamadanCalendar from '../components/RamadanCalendar';
import TrustSection from '../components/TrustSection';
import HajjPackages from '../components/HajjPackages';
import HajjGuide from '../components/HajjGuide';
import EnquirySection from '../components/EnquirySection';

export default function Home() {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }, [hash]);

  return (
    <>
      <RamadanHero />

      <InfoCards />

      <CommunitySection />

      <EventsSlider />

      <CulturalProgrammes />

      <RamadanCalendar />

      <TrustSection />

      <HajjPackages />

      <HajjGuide />

      <EnquirySection />
    </>
  );
}
