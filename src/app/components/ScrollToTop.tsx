import { useEffect } from 'react';
import { useLocation } from 'react-router';

/**
 * Scrolls the window to the top whenever the route (pathname) changes.
 * Fixes the "new page opens locked at the bottom" issue when following links.
 */
export function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    // Jump instantly to the top on navigation. `instant` avoids a jarring
    // long scroll animation from the previous page's scroll position.
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);

  return null;
}
