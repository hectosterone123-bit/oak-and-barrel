export default function SectionTitle({
  subtitle,
  title,
  description,
  alignment = 'center',
  light = false,
}) {
  const alignmentClasses = {
    left: 'text-left',
    center: 'text-center mx-auto',
    right: 'text-right ml-auto',
  };

  return (
    <div className={`max-w-3xl ${alignmentClasses[alignment]}`}>
      {subtitle && (
        <span
          className={`
            inline-block text-sm font-semibold uppercase tracking-wider mb-2
            ${light ? 'text-secondary' : 'text-secondary'}
          `}
        >
          {subtitle}
        </span>
      )}
      {title && (
        <h2
          className={`
            font-heading text-3xl md:text-4xl lg:text-5xl font-bold mb-4
            ${light ? 'text-light' : 'text-dark'}
          `}
        >
          {title}
        </h2>
      )}
      {description && (
        <p
          className={`
            text-lg md:text-xl
            ${light ? 'text-light/80' : 'text-dark/70'}
          `}
        >
          {description}
        </p>
      )}
    </div>
  );
}
