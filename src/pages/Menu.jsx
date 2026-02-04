import { motion } from 'framer-motion';
import { menuCategories } from '../data/menuData';
import MenuNav from '../components/menu/MenuNav';
import MenuSection from '../components/menu/MenuSection';
import SectionTitle from '../components/shared/SectionTitle';

export default function Menu() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-32 pb-16 md:pt-40 md:pb-20 bg-primary">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{
            backgroundImage: `url('/images/menu-hero.webp')`,
          }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <SectionTitle
              subtitle="Explore"
              title="Our Menu"
              description="Crafted with passion, served with pride. Every dish tells a story of tradition and innovation."
              alignment="center"
              light
            />
          </motion.div>
        </div>
      </section>

      {/* Menu Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <MenuNav categories={menuCategories} />

        <div className="py-8">
          {menuCategories.map((category) => (
            <MenuSection key={category.id} category={category} />
          ))}
        </div>
      </div>
    </div>
  );
}
