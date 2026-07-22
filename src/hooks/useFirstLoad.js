import { useState, useEffect } from 'react';
import { MIN_DURATION_MS, MAX_DURATION_MS } from '../components/PreLoader/constants';

export default function useFirstLoad() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let minTimerDone = false;
    let assetsLoaded = false;
    let finished = false;

    const finishLoading = () => {
      if (finished) return;
      finished = true;
      setIsLoading(false);
    };

    // Minimum display timer
    const minTimer = setTimeout(() => {
      minTimerDone = true;
      if (assetsLoaded || document.readyState === 'complete') {
        finishLoading();
      }
    }, MIN_DURATION_MS);

    // Hard safety cap timer
    const maxTimer = setTimeout(() => {
      finishLoading();
    }, MAX_DURATION_MS);

    // Asset readiness listener
    const handleLoad = () => {
      assetsLoaded = true;
      if (minTimerDone) {
        finishLoading();
      }
    };

    if (document.readyState === 'complete') {
      assetsLoaded = true;
    } else {
      window.addEventListener('load', handleLoad);
    }

    return () => {
      clearTimeout(minTimer);
      clearTimeout(maxTimer);
      window.removeEventListener('load', handleLoad);
    };
  }, []);

  return isLoading;
}
