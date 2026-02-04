import Hero from '../components/home/Hero';
import PopularItems from '../components/home/PopularItems';
import UpcomingEvents from '../components/home/UpcomingEvents';
import CTABanner from '../components/home/CTABanner';

export default function Home() {
  return (
    <>
      <Hero />
      <PopularItems />
      <UpcomingEvents />
      <CTABanner />
    </>
  );
}
