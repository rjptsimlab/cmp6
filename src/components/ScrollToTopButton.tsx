import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

export function ScrollToTopButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 480);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => {
        const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
      }}
      aria-label="Scroll back to top"
      className="no-print fixed bottom-6 right-6 z-30 w-11 h-11 inline-flex items-center justify-center bg-[#252B3A] text-[#F7F4EE] border border-[#F7F4EE]/15 hover:bg-[#31384B] transition-colors rounded-[2px]"
    >
      <ArrowUp className="w-4 h-4" aria-hidden="true" />
    </button>
  );
}
