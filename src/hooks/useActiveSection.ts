import { useEffect, useState } from 'react';

export function useActiveSection(sectionIds: readonly string[]): string {
  const [active, setActive] = useState(sectionIds[0] ?? 'home');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        }
      },
      { rootMargin: '-35% 0px -50% 0px', threshold: 0.05 }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    const onScrollBottom = () => {
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 48;
      if (atBottom && sectionIds.length > 0) {
        setActive(sectionIds[sectionIds.length - 1]);
      }
    };

    window.addEventListener('scroll', onScrollBottom, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScrollBottom);
    };
  }, [sectionIds]);

  return active;
}
