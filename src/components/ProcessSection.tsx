import { Fragment, useEffect, useRef } from 'react';
import { RiseText } from '@/components/RiseText';
import { StepDiagram } from '@/components/StepDiagram';
import { process } from '@/data/portfolio';

const DIM = 0.5;

const Words = ({ text }: { text: string }) => (
  <>
    {text.split(' ').map((word, index) => (
      <Fragment key={index}>
        {index > 0 && ' '}
        <span data-word>{word}</span>
      </Fragment>
    ))}
  </>
);

/** Lights up the words of each list item in reading order as the item scrolls up the screen. */
const useWordsLightUp = () => {
  const listRef = useRef<HTMLOListElement>(null);

  useEffect(() => {
    if (!listRef.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const steps = [...listRef.current.children].map((element) => ({
      element,
      words: [...element.querySelectorAll<HTMLElement>('[data-word]')],
    }));
    let frame = 0;

    const update = () => {
      frame = 0;
      for (const { element, words } of steps) {
        const { top, height } = element.getBoundingClientRect();
        const start = window.innerHeight * 0.92;
        const end = window.innerHeight * 0.62 - height * 0.5;
        const progress = Math.min(1, Math.max(0, (start - top) / (start - end)));
        words.forEach((word, index) => {
          const lit = Math.min(1, Math.max(0, progress * (words.length + 4) - index) / 4);
          word.style.opacity = String(DIM + (1 - DIM) * lit);
        });
      }
    };
    const schedule = () => {
      frame ||= requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, []);

  return listRef;
};

export const ProcessSection = () => {
  const listRef = useWordsLightUp();

  return (
    <section id="how-i-work" className="section">
      <div className="wrap">
        <h2 data-reveal className="display max-w-[14ch] text-[clamp(2.7rem,7vw,7.5rem)]">
          <RiseText text="How I change things that can't stop" />
        </h2>

        <ol ref={listRef} className="mt-10">
          {process.map((step, index) => (
            <li
              key={step.title}
              className="step grid items-center gap-x-20 gap-y-10 py-14 md:py-20 lg:min-h-[88svh] lg:grid-cols-[1.1fr_1fr]"
            >
              <div>
                <h3 className="display text-[clamp(2.4rem,5.2vw,5.5rem)]">
                  <Words text={step.title} />
                </h3>
                <p className="mt-6 max-w-xl text-lg leading-relaxed md:text-xl md:leading-relaxed">
                  <Words text={step.detail} />
                </p>
              </div>
              <StepDiagram step={index} />
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};
