import { BreakTheLoop } from '@/components/BreakTheLoop';
import { RiseText } from '@/components/RiseText';
import { profile } from '@/data/portfolio';

export const HeroSection = () => (
  <section className="overflow-hidden pb-12 pt-20 [@media(orientation:landscape)_and_(max-height:540px)]:pb-6 [@media(orientation:landscape)_and_(max-height:540px)]:pt-16 lg:flex lg:min-h-svh lg:items-center lg:pb-8 lg:pt-24">
    <div className="wrap grid items-center gap-x-10 gap-y-10 lg:grid-cols-[1fr_1.12fr] [@media(orientation:landscape)_and_(max-height:540px)]:grid-cols-2 [@media(orientation:landscape)_and_(max-height:540px)]:gap-y-4">
      <div className="relative z-10">
        <h1 data-reveal className="display text-[clamp(2.7rem,min(5vw,9.5svh),6rem)] [@media(orientation:landscape)_and_(max-height:540px)]:text-[clamp(1.8rem,9svh,2.6rem)]">
          <span className="sr-only">{profile.name}. </span>
          <RiseText text={profile.headline} />
        </h1>
        <p data-reveal className="fade-up mt-7 max-w-xl text-lg leading-relaxed [@media(orientation:landscape)_and_(max-height:540px)]:mt-3 [@media(orientation:landscape)_and_(max-height:540px)]:text-sm text-white/75">
          <strong className="font-semibold text-white">
            {profile.name}, {profile.role} at {profile.company}.
          </strong>{' '}
          {profile.intro}
        </p>
        <div data-reveal className="fade-up mt-8 flex flex-wrap [@media(orientation:landscape)_and_(max-height:540px)]:mt-4 items-center gap-3 font-semibold">
          <a href="#how-i-work" className="rounded-full bg-white px-6 py-3 text-ink transition-colors hover:bg-ember">
            See how I work
          </a>
          <a
            href="#contact"
            className="rounded-full border border-white/40 px-6 py-3 transition-colors hover:border-ember hover:text-ember"
          >
            Get in touch
          </a>
        </div>
      </div>

      {/* Comes first on portrait phones and tablets. Phones held sideways get the two-column layout. */}
      <div className="order-first lg:order-none [@media(orientation:landscape)_and_(max-height:540px)]:order-none">
        <BreakTheLoop className="h-[36svh] lg:h-[62svh] [@media(orientation:landscape)_and_(max-height:540px)]:h-[55svh]" />
      </div>
    </div>
  </section>
);
