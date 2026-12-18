import { useEffect, useRef } from 'react';
import photo from '@/assets/rohit-sharma.webp';
import { profile } from '@/data/portfolio';

/** The portrait rises out of its panel when it scrolls into view, then both lean slightly towards the cursor. */
export const Portrait = () => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      ref.current?.style.setProperty('--x', String((event.clientX / window.innerWidth) * 2 - 1));
      ref.current?.style.setProperty('--y', String((event.clientY / window.innerHeight) * 2 - 1));
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  return (
    <div
      ref={ref}
      data-reveal
      className="portrait relative mt-14 aspect-[1/0.86] w-full max-w-[20rem] lg:max-w-[24rem]"
    >
      <div className="portrait-panel absolute inset-0 rounded-[2.5rem] bg-cobalt" />
      {/* Taller than the panel, so the head rises above it. The rounded bottom hides the portrait until it rises. */}
      <div className="absolute inset-x-0 bottom-0 top-[-25%] overflow-hidden rounded-b-[2.5rem]">
        <img
          src={photo}
          alt={`Portrait of ${profile.name}`}
          width={960}
          height={930}
          loading="lazy"
          decoding="async"
          className="portrait-photo absolute inset-x-0 bottom-0 w-full"
        />
      </div>
    </div>
  );
};
