import MenuItem from './MenuItem';

export default function MenuSection({ category }) {
  return (
    <section id={category.id} className="mb-16 scroll-mt-32">
      <div className="mb-8">
        <h2 className="font-heading text-3xl md:text-4xl font-bold text-dark mb-2">
          {category.name}
        </h2>
        {category.description && (
          <p className="text-dark/60 text-lg">
            {category.description}
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {category.items.map((item, index) => (
          <MenuItem key={item.id} item={item} index={index} />
        ))}
      </div>
    </section>
  );
}
