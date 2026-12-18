import { useState } from 'react';
import { ArrowUpRight, Github, Play } from 'lucide-react';
import { RiseText } from '@/components/RiseText';
import { projects, type Project } from '@/data/portfolio';

const linkStyle =
  'inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 font-semibold text-white transition-colors hover:bg-primary';

/** Shows the video's thumbnail, and loads YouTube only when someone presses play. */
const Video = ({ id, title }: { id: string; title: string }) => {
  const [playing, setPlaying] = useState(false);

  if (playing) {
    return (
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1`}
        title={`${title} walkthrough video`}
        className="h-full w-full border-0"
        allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
        allowFullScreen
      />
    );
  }

  return (
    <button type="button" onClick={() => setPlaying(true)} className="group relative block h-full w-full">
      <img
        src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
        alt=""
        width={480}
        height={360}
        loading="lazy"
        decoding="async"
        className="h-full w-full object-cover opacity-80 transition-opacity group-hover:opacity-100"
      />
      <span className="absolute inset-0 flex items-end p-4 md:p-7">
        <span className="inline-flex items-center gap-3 rounded-full bg-white px-6 py-3 font-semibold text-ink transition-colors group-hover:bg-ember">
          <Play className="h-5 w-5 fill-current" aria-hidden="true" />
          Play the walkthrough<span className="sr-only">: {title}</span>
        </span>
      </span>
    </button>
  );
};

const ProjectText = ({ project }: { project: Project }) => (
  <div>
    <h3 className="display text-3xl md:text-5xl">{project.title}</h3>
    <p className="mt-5 text-xl leading-relaxed">{project.description}</p>
    <div className="mt-7 flex flex-wrap gap-3">
      <a href={project.github} target="_blank" rel="noopener noreferrer" className={linkStyle}>
        <Github className="h-5 w-5" aria-hidden="true" />
        View code<span className="sr-only"> for {project.title}</span>
      </a>
      {project.demo && (
        <a href={project.demo} target="_blank" rel="noopener noreferrer" className={linkStyle}>
          <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
          Live demo<span className="sr-only"> of {project.title}</span>
        </a>
      )}
    </div>
  </div>
);

const ProjectDetails = ({ project }: { project: Project }) => (
  <div>
    <ul className="bullets text-lg">
      {project.features.map((feature) => (
        <li key={feature}>{feature}</li>
      ))}
    </ul>
    <p className="mt-6 leading-relaxed">
      <span className="font-bold">Built with </span>
      {project.techStack.join(', ')}
    </p>
  </div>
);

export const ProjectsSection = () => (
  <section id="projects" className="section">
    <div className="wrap">
      <h2 data-reveal className="section-title">
        <RiseText text="One app, built twice" />
      </h2>
      <p className="mt-6 max-w-2xl text-xl leading-relaxed">
        Framely started on managed Azure services. Then I rebuilt how it ships, on Kubernetes with GitOps.
      </p>

      <div className="mt-14 space-y-20 md:mt-20 md:space-y-28">
        {projects.map((project) => (
          <article key={project.title} data-reveal className="fade-up grid gap-x-16 gap-y-10 lg:grid-cols-2">
            {project.video && (
              <div className="aspect-video overflow-hidden rounded-[2rem] bg-ink lg:col-span-2">
                <Video id={project.video} title={project.title} />
              </div>
            )}
            <ProjectText project={project} />
            <ProjectDetails project={project} />
          </article>
        ))}
      </div>
    </div>
  </section>
);
