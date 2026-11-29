import React, { useEffect, useRef, useState } from 'react';

interface Props {
  children: React.ReactNode;
  /** Height reserved before the template mounts, so the page doesn't jump. */
  minHeight?: number;
}

/**
 * Renders children only once they come near the viewport. Off-screen templates
 * cost nothing: no markup, no images downloaded, no animations running.
 */
export function LazyMount({ children, minHeight = 520 }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || shown) return;
    if (!('IntersectionObserver' in window)) {
      setShown(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShown(true);
          io.disconnect();
        }
      },
      { rootMargin: '600px 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [shown]);

  return (
    <div ref={ref} style={shown ? undefined : { minHeight }}>
      {shown ? children : <div className="h-full w-full bg-white" style={{ minHeight }} aria-hidden />}
    </div>);

}