import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { DevOpsSign } from '@/components/DevOpsSign';
import { RiseText } from '@/components/RiseText';
import { profile } from '@/data/portfolio';

export const ContactSection = () => {
  const [status, setStatus] = useState<'idle' | 'copied' | 'failed'>('idle');

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setStatus('copied');
    } catch {
      setStatus('failed');
    }
    window.setTimeout(() => setStatus('idle'), 2500);
  };

  return (
    <section id="contact" className="section">
      <div className="wrap relative">
        <DevOpsSign className="mb-10 h-52 w-full max-w-md xl:absolute xl:bottom-0 xl:right-10 xl:mb-0 xl:h-64 xl:w-[34vw] xl:max-w-[34rem]" />
        <h2 data-reveal className="display max-w-[14ch] text-[clamp(2.7rem,7vw,7.5rem)]">
          <RiseText text="Running something that can't go down?" />
        </h2>
        <p className="mt-8 max-w-xl text-xl leading-relaxed text-white/75">
          Tell me what it is and what worries you about it. Email is the best way to reach me.
        </p>

        <a
          href={`mailto:${profile.email}`}
          className="mt-8 inline-block break-all text-2xl font-bold underline decoration-2 underline-offset-8 hover:decoration-4 sm:text-4xl"
        >
          {profile.email}
        </a>

        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
          <button
            type="button"
            onClick={copyEmail}
            className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-semibold text-ink transition-colors hover:bg-ember"
          >
            {status === 'copied' ? (
              <Check className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Copy className="h-4 w-4" aria-hidden="true" />
            )}
            <span aria-live="polite">
              {status === 'copied' ? 'Email copied' : status === 'failed' ? "Couldn't copy" : 'Copy email'}
            </span>
          </button>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="py-2 font-semibold underline-offset-4 hover:underline">
            LinkedIn
          </a>
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className="py-2 font-semibold underline-offset-4 hover:underline">
            GitHub
          </a>
        </div>
      </div>
    </section>
  );
};
