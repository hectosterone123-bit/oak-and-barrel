import { motion } from 'framer-motion';
import OurStory from '../components/about/OurStory';
import LocationHours from '../components/about/LocationHours';
import ContactForm from '../components/about/ContactForm';
import SectionTitle from '../components/shared/SectionTitle';

export default function About() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-32 pb-16 md:pt-40 md:pb-20 bg-primary">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{
            backgroundImage: `url('/images/about-hero.webp')`,
          }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <SectionTitle
              subtitle="Get to Know Us"
              title="About Oak & The Barrel"
              description="Where tradition meets taste, and every guest becomes family"
              alignment="center"
              light
            />
          </motion.div>
        </div>
      </section>

      {/* Our Story */}
      <OurStory />

      {/* Location & Hours */}
      <LocationHours />

      {/* Contact Form */}
      <section className="py-20 md:py-28 bg-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            subtitle="Get in Touch"
            title="Contact Us"
            description="Have a question or want to plan a special event? We'd love to hear from you."
            alignment="center"
          />
          <div className="mt-12">
            <ContactForm />
          </div>
        </div>
      </section>
    </div>
  );
}
