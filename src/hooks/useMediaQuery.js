import { useEffect, useState } from 'react';

/**
 * Subscribes safely to a CSS media query across viewports and pointer types.
 */
export function useMediaQuery(query) {
  const [matches, setMatches] = useState(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia(query).matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return undefined;
    const mediaQueryList = window.matchMedia(query);
    setMatches(mediaQueryList.matches);
    const onChange = (event) => setMatches(event.matches);
    mediaQueryList.addEventListener?.('change', onChange);
    return () => mediaQueryList.removeEventListener?.('change', onChange);
  }, [query]);

  return matches;
}
