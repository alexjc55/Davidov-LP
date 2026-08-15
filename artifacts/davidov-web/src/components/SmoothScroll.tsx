import { useEffect, type ReactNode } from 'react';
import Lenis from 'lenis';

// Site-wide inertial smooth scrolling. The instance is exposed on window so
// programmatic scrolls (e.g. footer "back to top") route through Lenis.

declare global {
  interface Window {
    __lenis?: Lenis;
  }
}

export function SmoothScroll({ children }: { children: ReactNode }) {
  useEffect(() => {
    // The admin panel keeps native scrolling.
    if (window.location.pathname.includes('/admin')) return;
    const lenis = new Lenis({
      autoRaf: true,
      // Smooth anchor navigation that clears the fixed header.
      anchors: { offset: -90 },
      lerp: 0.11,
    });
    window.__lenis = lenis;
    return () => {
      lenis.destroy();
      delete window.__lenis;
    };
  }, []);

  return <>{children}</>;
}
