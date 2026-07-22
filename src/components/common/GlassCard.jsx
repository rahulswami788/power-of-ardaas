
export default function GlassCard({
  children,
  className = '',
  hoverEffect = 'lift', // lift, glow, none
  onClick
}) {
  const getHoverStyles = () => {
    switch (hoverEffect) {
      case 'lift':
        return 'hover:-translate-y-2 hover:shadow-premium';
      case 'glow':
        return 'hover:border-brand-gold/60 hover:shadow-gold-glow';
      default:
        return '';
    }
  };

  return (
    <div 
      onClick={onClick}
      className={`glass-panel p-6 rounded-card border-brand-gold/20 transition-all duration-500 overflow-hidden relative ${getHoverStyles()} ${className}`}
    >
      {children}
    </div>
  );
}
