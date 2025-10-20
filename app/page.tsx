'use client';

import HeroSlide from '@/components/slides/HeroSlide';
import TeamSlide from '@/components/slides/TeamSlide';
import HappiSlide from '@/components/slides/HappiSlide';
import ShowTemplatesSlide from '@/components/slides/ShowTemplatesSlide';
import FundraiseSlide from '@/components/slides/FundraiseSlide';
import OpportunitySlide from '@/components/slides/OpportunitySlide';
import UserJourneySlide from '@/components/slides/UserJourneySlide';
import BusinessModelSlide from '@/components/slides/BusinessModelSlide';

export default function Home() {
  return (
    <>
      <HeroSlide />
      <TeamSlide />
      <HappiSlide />
      <ShowTemplatesSlide />
      <OpportunitySlide />
      <UserJourneySlide />
      <BusinessModelSlide />
      <FundraiseSlide />
    </>
  );
}
