import { motion } from 'framer-motion';
import { useModal } from '../../context/ModalContext';
import Button from '../shared/Button';

export default function CTABanner() {
  const { openReservationModal } = useModal();

  return (
    <section className="relative py-24 md:py-32 overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-fixed"
        style={{
          backgroundImage: `url('/images/cta-bg.webp')`,
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-primary/90" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="inline-block text-secondary text-sm font-semibold uppercase tracking-wider mb-4">
            Your Table Awaits
          </span>

          <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-light mb-6">
            Join Us for an Unforgettable Dining Experience
          </h2>

          <p className="text-light/80 text-lg md:text-xl mb-8 max-w-2xl mx-auto">
            From perfectly aged steaks to fresh sushi creations, every dish tells a story.
            Reserve your table today and discover why we're New York's favorite gathering place.
          </p>

          <Button
            variant="secondary"
            size="lg"
            onClick={openReservationModal}
          >
            Make a Reservation
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
