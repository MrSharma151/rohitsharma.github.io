import { profile } from '@/data/portfolio';

export const Footer = () => (
  <footer>
    <div className="wrap flex flex-wrap justify-between gap-x-6 gap-y-2 items-center py-6">
      <p>
        © {new Date().getFullYear()} {profile.name}
      </p>
      <a href="#top" className="py-2 underline-offset-4 hover:underline">
        Back to top
      </a>
    </div>
  </footer>
);
