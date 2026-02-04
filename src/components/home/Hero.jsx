import { motion } from 'framer-motion';
import { MapPin, ChevronDown } from 'lucide-react';
import { useModal } from '../../context/ModalContext';
import { restaurantInfo } from '../../data/restaurantData';
import Button from '../shared/Button';

export default function Hero() {
  const { openReservationModal } = useModal();

  const scrollToContent = () => {
    window.scrollTo({
      top: window.innerHeight - 80,
      behavior: 'smooth',
    });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('/images/hero-bg.webp')`,
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-dark/70 via-dark/50 to-dark/80" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {/* Location Badge */}
          <div className="inline-flex items-center bg-light/10 backdrop-blur-sm rounded-full px-4 py-2 mb-6">
            <MapPin size={18} className="text-secondary mr-2" />
            <span className="text-light text-sm font-medium">New York City</span>
          </div>

          {/* Title */}
          <h1 className="font-heading text-5xl md:text-6xl lg:text-7xl font-bold text-light mb-6">
            {restaurantInfo.name}
          </h1>

          {/* Tagline */}
          <p className="text-xl md:text-2xl text-light/90 mb-8 max-w-2xl mx-auto">
            {restaurantInfo.tagline}
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button to="/menu" variant="secondary" size="lg">
              View Our Menu
            </Button>
            <Button
              variant="outlineLight"
              size="lg"
              onClick={openReservationModal}
            >
              Make a Reservation
            </Button>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.button
        onClick={scrollToContent}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-light/60 hover:text-light transition-colors"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.5 }}
        aria-label="Scroll to content"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <ChevronDown size={32} />
        </motion.div>
      </motion.button>
    </section>
  );
}
