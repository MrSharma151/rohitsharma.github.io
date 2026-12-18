import { RiseText } from '@/components/RiseText';
import { experiences } from '@/data/portfolio';

const [current, ...previous] = experiences;

export const ExperienceSection = () => (
  <section id="experience" className="section">
    <div className="wrap">
      <h2 className="sr-only">Experience</h2>

      <article>
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-5">
          <h3 data-reveal className="display text-[clamp(3rem,10.5vw,11rem)]">
            <RiseText text={current.company} />
          </h3>
          <div className="text-lg md:pb-3">
            <p className="font-semibold">{current.title}</p>
            <p className="text-muted-foreground">{current.period}</p>
            <p className="text-muted-foreground">{current.location}</p>
          </div>
        </div>
        <p data-reveal className="fade-up mt-8 max-w-4xl text-2xl font-medium leading-snug md:mt-12 md:text-4xl md:leading-tight">
          {current.description}
        </p>
        <ul className="mt-10 grid gap-x-14 text-lg leading-relaxed md:mt-16 md:grid-cols-2">
          {current.highlights.map((highlight) => (
            <li key={highlight} data-reveal className="fade-up border-t border-foreground/20 py-5">
              {highlight}
            </li>
          ))}
        </ul>
      </article>

      <div className="mt-20 grid gap-5 md:mt-28 lg:grid-cols-2">
        {previous.map((exp) => (
          <article key={`${exp.company}-${exp.period}`} data-reveal className="fade-up rounded-[2rem] bg-card p-7 md:p-12">
            <h3 className="display text-4xl md:text-5xl">{exp.company}</h3>
            <p className="mt-4 text-lg font-semibold">{exp.title}</p>
            <p className="text-muted-foreground">
              {exp.period}, {exp.location}
            </p>
            <p className="mt-5 text-xl leading-relaxed">{exp.description}</p>
            <ul className="bullets mt-5">
              {exp.highlights.map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </div>
  </section>
);
