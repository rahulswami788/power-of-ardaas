import { motion } from 'framer-motion';
import { MIN_DURATION_MS } from './constants';
import './PreLoader.css';
import { siteConfig } from '../../data/siteConfig';

export default function PreLoader() {
  // Hand-placed ambient background embers for rich premium feel
  const particles = [
    { id: 1, cx: "25%", cy: "30%", r: "2.5", className: "particle-1 fill-brand-gold/40" },
    { id: 2, cx: "75%", cy: "25%", r: "3", className: "particle-2 fill-brand-gold/30" },
    { id: 3, cx: "15%", cy: "70%", r: "2", className: "particle-3 fill-brand-gold/20" },
    { id: 4, cx: "85%", cy: "80%", r: "3.5", className: "particle-1 fill-brand-orange/20" },
    { id: 5, cx: "50%", cy: "15%", r: "1.5", className: "particle-2 fill-brand-gold/50" },
    { id: 6, cx: "30%", cy: "85%", r: "3", className: "particle-3 fill-brand-orange/30" },
    { id: 7, cx: "90%", cy: "45%", r: "2.5", className: "particle-2 fill-brand-gold/30" },
    { id: 8, cx: "10%", cy: "40%", r: "3", className: "particle-1 fill-brand-gold/45" },
  ];

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ 
        opacity: 0,
        transition: { duration: 0.6, ease: [0.43, 0.13, 0.23, 0.96] }
      }}
      className="fixed inset-0 z-[9999] bg-[#170a32] flex flex-col items-center justify-center select-none"
      role="status"
      aria-live="polite"
      aria-label="Loading Power Of Ardaas"
    >
      {/* Background Glows */}
      <div className="absolute w-[350px] h-[350px] rounded-full bg-brand-purple-light/20 blur-[100px] -translate-x-12 -translate-y-12"></div>
      <div className="absolute w-[300px] h-[300px] rounded-full bg-brand-gold/5 blur-[90px] translate-x-16 translate-y-16"></div>

      {/* GPU Particles */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none" xmlns="http://www.w3.org/2000/svg">
        {particles.map((p) => (
          <circle key={p.id} cx={p.cx} cy={p.cy} r={p.r} className={p.className} />
        ))}
      </svg>

      {/* Center Content Ring and Mandala */}
      <div className="relative flex flex-col items-center justify-center text-center space-y-8">
        
        {/* Mandala and Circular Progress */}
        <div className="relative w-36 h-36 flex items-center justify-center">
          {/* Progress Ring (Outer Circle) */}
          <svg className="absolute w-full h-full -rotate-90" viewBox="0 0 100 100">
            {/* Background thin track */}
            <circle
              cx="50"
              cy="50"
              r="45"
              fill="none"
              stroke="rgba(246, 196, 83, 0.08)"
              strokeWidth="1.5"
            />
            {/* Animated progress sweep */}
            <circle
              cx="50"
              cy="50"
              r="45"
              fill="none"
              stroke="url(#progress-gradient)"
              strokeWidth="2"
              strokeLinecap="round"
              className="progress-ring-circle"
              style={{
                animation: `progress-sweep ${MIN_DURATION_MS}ms cubic-bezier(0.4, 0, 0.2, 1) forwards`
              }}
            />
            <defs>
              <linearGradient id="progress-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#F6C453" />
                <stop offset="100%" stopColor="#D97706" />
              </linearGradient>
            </defs>
          </svg>

          {/* Rotating Mandala Artwork (SVG) */}
          <motion.div
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="w-24 h-24 text-brand-gold animate-rotate-mandala"
          >
            <svg viewBox="0 0 100 100" className="w-full h-full fill-none stroke-current" strokeWidth="1">
              {/* Central Sun */}
              <circle cx="50" cy="50" r="8" strokeWidth="1.5" />
              <circle cx="50" cy="50" r="11" strokeDasharray="3 3" />
              
              {/* Outer decorative rings */}
              <circle cx="50" cy="50" r="22" strokeWidth="1" />
              <circle cx="50" cy="50" r="32" strokeWidth="0.75" strokeDasharray="2 4" />
              <circle cx="50" cy="50" r="40" strokeWidth="1.25" />

              {/* Rays / Lines */}
              <g strokeWidth="0.75">
                <line x1="50" y1="18" x2="50" y2="28" />
                <line x1="50" y1="72" x2="50" y2="82" />
                <line x1="18" y1="50" x2="28" y2="50" />
                <line x1="72" y1="50" x2="82" y2="50" />
                
                <line x1="27.4" y1="27.4" x2="34.5" y2="34.5" />
                <line x1="65.5" y1="65.5" x2="72.6" y2="72.6" />
                <line x1="27.4" y1="72.6" x2="34.5" y2="65.5" />
                <line x1="65.5" y1="34.5" x2="72.6" y2="27.4" />
              </g>

              {/* Star Polygon in middle */}
              <polygon points="50,22 58,42 78,50 58,58 50,78 42,58 22,50 42,42" strokeWidth="1" />
              <polygon points="50,28 55,45 72,50 55,55 50,72 45,55 28,50 45,45" strokeWidth="0.5" strokeDasharray="1 1" />
            </svg>
          </motion.div>
        </div>

        {/* Brand Text Identity */}
        <div className="flex flex-col items-center space-y-2">
          {/* Wordmark */}
          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
            className="font-serif font-bold text-3xl tracking-wider text-brand-cream text-glow"
          >
            {siteConfig.businessName}
          </motion.h1>
          {/* Tagline */}
          <motion.span
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6, ease: "easeOut" }}
            className="text-[9px] uppercase tracking-[0.35em] text-brand-orange font-bold font-sans"
          >
            {siteConfig.tagline}
          </motion.span>
        </div>

        {/* Loading Message */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1, ease: "easeInOut" }}
          className="text-xs font-sans text-brand-cream/60 italic tracking-wider animate-pulse"
        >
          Preparing your journey...
        </motion.p>

      </div>
    </motion.div>
  );
}
