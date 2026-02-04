import { Link } from 'react-router-dom';

const variants = {
  primary: 'bg-primary text-light hover:bg-primary/90 focus:ring-primary',
  secondary: 'bg-secondary text-dark hover:bg-secondary/90 focus:ring-secondary',
  outline: 'border-2 border-primary text-primary hover:bg-primary hover:text-light focus:ring-primary',
  outlineLight: 'border-2 border-light text-light hover:bg-light hover:text-dark focus:ring-light',
};

const sizes = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-base',
  lg: 'px-8 py-4 text-lg',
};

export default function Button({
  variant = 'primary',
  size = 'md',
  children,
  className = '',
  href,
  to,
  type = 'button',
  ...props
}) {
  const baseStyles = `
    inline-flex items-center justify-center
    font-medium rounded-lg
    transition-all duration-300
    focus:outline-none focus:ring-2 focus:ring-offset-2
    disabled:opacity-50 disabled:cursor-not-allowed
  `;

  const combinedStyles = `${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`;

  if (to) {
    return (
      <Link to={to} className={combinedStyles} {...props}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={combinedStyles} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} className={combinedStyles} {...props}>
      {children}
    </button>
  );
}
