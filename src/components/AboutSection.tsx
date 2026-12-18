import { Portrait } from '@/components/Portrait';
import { RiseText } from '@/components/RiseText';
import { about, aboutLead, certification, education, profile, skills } from '@/data/portfolio';

const facts = [
  { label: 'Based in', value: profile.location },
  { label: 'Certification', value: certification },
  { label: 'Education', value: `${education.degree}, ${education.school}, ${education.period}` },
];

const tiles = ['card-cobalt', 'card-ember', 'card-ink', 'card-lilac', 'card-ink', 'card-cobalt'];

export const AboutSection = () => (
  <section id="about" className="section">
    <div className="wrap">
      <div className="grid items-end gap-x-20 gap-y-12 lg:grid-cols-[auto_1fr]">
        <div className="lg:w-96">
          <Portrait />
        </div>
        <h2 data-reveal className="display text-[clamp(2.3rem,4.9vw,5rem)]">
          <RiseText text={aboutLead} />
        </h2>
      </div>

      <div className="mt-12 grid gap-x-16 gap-y-12 md:mt-20 lg:grid-cols-[1.5fr_1fr]">
        <div className="max-w-prose space-y-5 text-xl leading-relaxed">
          {about.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <dl className="space-y-6">
          {facts.map((fact) => (
            <div key={fact.label}>
              <dt className="text-muted-foreground">{fact.label}</dt>
              <dd className="mt-1 font-semibold leading-snug">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <h3 className="display mt-20 text-3xl md:mt-28 md:text-4xl">Tools I reach for</h3>
      <dl className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((group, index) => (
          <div
            key={group.title}
            data-reveal
            className={`fade-up flex min-h-[15rem] flex-col justify-between gap-8 rounded-[2rem] p-7 ${tiles[index % tiles.length]}`}
          >
            <dt className="text-lg">{group.title}</dt>
            <dd className="text-3xl font-semibold leading-tight tracking-tight">{group.items.join(', ')}</dd>
          </div>
        ))}
      </dl>
    </div>
  </section>
);
