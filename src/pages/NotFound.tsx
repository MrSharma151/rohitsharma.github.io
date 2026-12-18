import { useEffect } from 'react';
import { DevOpsSign } from '@/components/DevOpsSign';

const NotFound = () => {
  useEffect(() => {
    const title = document.title;
    const robots = document.createElement('meta');
    robots.name = 'robots';
    robots.content = 'noindex';
    document.head.append(robots);
    document.title = 'Page not found | Rohit Sharma';
    return () => {
      robots.remove();
      document.title = title;
    };
  }, []);

  return (
    <main className="flex min-h-svh flex-col items-center justify-center gap-8 bg-ink px-5 text-center text-white">
      <DevOpsSign className="h-48 w-full max-w-md" />
      <h1 className="display text-[clamp(2.5rem,7vw,5rem)]">This page isn't running.</h1>
      <p className="max-w-md text-lg text-white/75">The address may have changed, or never existed.</p>
      <a href="/" className="rounded-full bg-white px-6 py-3 font-semibold text-ink transition-colors hover:bg-ember">
        Go to the homepage
      </a>
    </main>
  );
};

export default NotFound;
