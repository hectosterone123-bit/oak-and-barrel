import { motion } from 'framer-motion';

const tagStyles = {
  signature: 'bg-secondary text-dark',
  GF: 'bg-accent/10 text-accent',
  V: 'bg-green-100 text-green-700',
  spicy: 'bg-red-100 text-red-600',
  'chef special': 'bg-primary/10 text-primary',
  shareable: 'bg-blue-100 text-blue-600',
};

export default function MenuItem({ item, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05 }}
      className="flex gap-4 p-4 bg-white rounded-xl hover:shadow-md transition-all duration-300 group"
    >
      {/* Image */}
      <div className="w-24 h-24 flex-shrink-0 rounded-lg overflow-hidden">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          loading="lazy"
        />
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2 mb-1">
          <h3 className="font-heading text-lg font-semibold text-dark group-hover:text-primary transition-colors truncate">
            {item.name}
          </h3>
          <span className="text-primary font-bold text-lg flex-shrink-0">
            ${item.price}
          </span>
        </div>

        <p className="text-dark/60 text-sm line-clamp-2 mb-2">
          {item.description}
        </p>

        {/* Tags */}
        {item.tags && item.tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {item.tags.map((tag) => (
              <span
                key={tag}
                className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                  tagStyles[tag] || 'bg-light text-dark/70'
                }`}
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
}
