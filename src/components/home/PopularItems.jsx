import { motion } from 'framer-motion';
import { popularItems } from '../../data/menuData';
import SectionTitle from '../shared/SectionTitle';
import Button from '../shared/Button';

export default function PopularItems() {
  return (
    <section className="py-20 md:py-28 bg-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          subtitle="Our Favorites"
          title="Guest Favorites"
          description="Discover the dishes that keep our guests coming back for more"
          alignment="center"
        />

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {popularItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300"
            >
              {/* Image */}
              <div className="relative h-56 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                {item.tags.includes('signature') && (
                  <span className="absolute top-4 right-4 bg-secondary text-dark text-xs font-semibold px-3 py-1 rounded-full">
                    Signature
                  </span>
                )}
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-heading text-xl font-semibold text-dark group-hover:text-primary transition-colors">
                    {item.name}
                  </h3>
                  <span className="text-primary font-bold text-lg">
                    ${item.price}
                  </span>
                </div>
                <p className="text-dark/60 text-sm line-clamp-2">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View Menu Button */}
        <div className="mt-12 text-center">
          <Button to="/menu" variant="outline" size="lg">
            View Full Menu
          </Button>
        </div>
      </div>
    </section>
  );
}
