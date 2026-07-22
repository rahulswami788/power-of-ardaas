import { BrowserRouter } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { ThemeProvider } from './context/ThemeContext';
import AppRouter from './router/AppRouter';
import { AnimatePresence, motion } from 'framer-motion';
import PreLoader from './components/PreLoader/PreLoader';
import useFirstLoad from './hooks/useFirstLoad';

export default function App() {
  const isLoading = useFirstLoad();

  return (
    <ThemeProvider>
      <HelmetProvider>
        <BrowserRouter>
          {/* PreLoader Overlay */}
          <AnimatePresence>
            {isLoading && <PreLoader />}
          </AnimatePresence>

          {/* Main App content wrapper */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ 
              opacity: isLoading ? 0 : 1,
              transition: { duration: 0.8, ease: "easeOut" }
            }}
            aria-hidden={isLoading}
            className={isLoading ? "pointer-events-none select-none max-h-screen overflow-hidden" : ""}
          >
            <AppRouter />
          </motion.div>
        </BrowserRouter>
      </HelmetProvider>
    </ThemeProvider>
  );
}
