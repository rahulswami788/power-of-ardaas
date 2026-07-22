export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'center', // center, left
  isDark = false,
  className = ''
}) {
  const eyebrowColorClass = isDark 
    ? 'text-brand-gold-light' 
    : 'text-brand-orange';

  const titleColorClass = isDark 
    ? 'text-brand-gold' 
    : 'text-brand-purple dark:text-brand-gold';

  const subtitleColorClass = isDark 
    ? 'text-brand-cream/90' 
    : 'text-gray-700 dark:text-brand-cream-dark';

  return (
    <div 
      className={`max-w-3xl mb-16 ${
        align === 'center' ? 'mx-auto text-center' : 'text-left'
      } ${className}`}
    >
      {eyebrow && (
        <span className={`block text-xs font-bold uppercase tracking-[0.25em] mb-3 ${eyebrowColorClass}`}>
          {eyebrow}
        </span>
      )}
      
      {title && (
        <h2 className={`font-serif font-bold text-3xl md:text-4xl lg:text-5xl leading-tight ${titleColorClass}`}>
          {title}
        </h2>
      )}

      {title && <div className={`h-[2px] bg-brand-gold w-20 my-4 ${align === 'center' ? 'mx-auto' : ''}`} />}

      {subtitle && (
        <p className={`text-base md:text-lg leading-relaxed mt-2 ${subtitleColorClass}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
