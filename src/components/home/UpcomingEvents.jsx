import { motion } from 'framer-motion';
import { Music, Guitar, Users } from 'lucide-react';
import { upcomingEvents, familyNote } from '../../data/eventsData';
import SectionTitle from '../shared/SectionTitle';

const iconMap = {
  music: Music,
  guitar: Guitar,
};

export default function UpcomingEvents() {
  return (
    <section className="py-20 md:py-28 bg-dark relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          subtitle="Join Us"
          title="Live Music & Events"
          description="Experience the perfect blend of great food and live entertainment"
          alignment="center"
          light
        />

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
          {upcomingEvents.map((event, index) => {
            const Icon = iconMap[event.icon] || Music;

            return (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                className="relative group"
              >
                <div className="relative h-80 md:h-96 rounded-2xl overflow-hidden">
                  {/* Image */}
                  <img
                    src={event.image}
                    alt={event.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    loading="lazy"
                  />

                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/50 to-transparent" />

                  {/* Content */}
                  <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="p-2 bg-secondary rounded-full">
                        <Icon size={20} className="text-dark" />
                      </div>
                      <span className="text-secondary font-semibold">
                        {event.day}
                      </span>
                    </div>

                    <h3 className="font-heading text-2xl md:text-3xl font-bold text-light mb-2">
                      {event.title}
                    </h3>

                    <p className="text-light/80 text-sm mb-3">
                      {event.time}
                    </p>

                    <p className="text-light/70 text-sm line-clamp-2">
                      {event.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Family Note */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-12 flex items-center justify-center gap-2 text-light/60"
        >
          <Users size={20} className="text-secondary" />
          <span>{familyNote}</span>
        </motion.div>
      </div>
    </section>
  );
}
