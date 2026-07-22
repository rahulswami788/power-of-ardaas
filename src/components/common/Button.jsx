import { useState } from 'react';
import useMagneticButton from '../../hooks/useMagneticButton';

export default function Button({
  children,
  variant = 'primary', // primary, secondary, glass
  type = 'button',
  onClick,
  className = '',
  disabled = false,
  href,
  target,
  rel
}) {
  const magneticRef = useMagneticButton();
  const [ripples, setRipples] = useState([]);

  const createRipple = (e) => {
    if (disabled) return;

    const button = e.currentTarget;
    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;

    const newRipple = {
      id: Date.now(),
      style: {
        width: `${size}px`,
        height: `${size}px`,
        left: `${x}px`,
        top: `${y}px`
      }
    };

    setRipples((prev) => [...prev, newRipple]);

    // Cleanup ripple after animation completes
    setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== newRipple.id));
    }, 600);

    if (onClick) onClick(e);
  };

  const getVariantStyles = () => {
    switch (variant) {
      case 'primary':
        return 'bg-gradient-cta text-brand-purple-dark hover:brightness-105 shadow-premium';
      case 'secondary':
        return 'border border-brand-gold text-brand-gold hover:bg-brand-gold/10';
      case 'glass':
        return 'glass-panel text-brand-purple dark:text-brand-cream hover:border-brand-gold/50';
      default:
        return '';
    }
  };

  const baseStyles = 'relative inline-flex items-center justify-center px-8 py-3.5 rounded-full font-sans font-bold text-sm tracking-wider uppercase cursor-pointer select-none transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-brand-gold outline-none active:scale-95 disabled:opacity-50 disabled:pointer-events-none ripple';

  const props = {
    ref: magneticRef,
    className: `${baseStyles} ${getVariantStyles()} ${className}`,
    onClick: createRipple,
    disabled,
    type
  };

  const rippleElements = ripples.map((r) => (
    <span key={r.id} style={r.style} className="ripple-circle" />
  ));

  if (href) {
    if (href.startsWith('#')) {
      return (
        <a 
          href={href} 
          {...props} 
          onClick={(e) => {
            e.preventDefault();
            createRipple(e);
            const targetEl = document.querySelector(href);
            if (targetEl) {
              const headerOffset = 90;
              const elementPosition = targetEl.getBoundingClientRect().top;
              const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
              window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
              });
            }
          }}
        >
          {children}
          {rippleElements}
        </a>
      );
    }
    return (
      <a href={href} target={target} rel={rel} {...props}>
        {children}
        {rippleElements}
      </a>
    );
  }

  return (
    <button {...props}>
      {children}
      {rippleElements}
    </button>
  );
}
