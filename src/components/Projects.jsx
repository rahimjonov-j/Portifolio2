import { ExternalLink, Github } from "lucide-react";
import { projects } from "../data";

export default function Projects() {
  return (
    <section id="projects" className="px-5 py-20">
      <div className="mx-auto w-full max-w-6xl space-y-8">
        <div className="space-y-3">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-zinc-500">
            Loyihalar
          </p>
          <h2 className="text-3xl font-semibold text-zinc-900 dark:text-zinc-100">
            Tanlangan ishlar
          </h2>
          <p className="max-w-2xl text-base text-zinc-600 dark:text-zinc-400">
            Har bir loyiha — yangi muammoni hal qilish, tezkor yetkazish va
            foydalanuvchi tajribasini yaxshilashga qaratilgan.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((project) => (
            <article
              key={project.title}
              className="group overflow-hidden rounded-3xl border border-zinc-200 bg-white/70 shadow-sm transition hover:-translate-y-1 hover:shadow-lg dark:border-zinc-800 dark:bg-zinc-900/60"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  loading="lazy"
                />
              </div>
              <div className="space-y-4 p-6">
                <div className="space-y-2">
                  <h3 className="text-xl font-semibold text-zinc-900 dark:text-zinc-100">
                    {project.title}
                  </h3>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400">
                    {project.description}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-zinc-100 px-3 py-1 text-xs text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex flex-wrap gap-3 pt-2">
                  <a
                    href={project.live}
                    className="inline-flex items-center gap-2 rounded-full bg-zinc-900 px-4 py-2 text-xs font-medium text-white transition hover:bg-zinc-800 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Live Demo
                    <ExternalLink size={14} />
                  </a>
                  <a
                    href={project.github}
                    className="inline-flex items-center gap-2 rounded-full border border-zinc-300 px-4 py-2 text-xs font-medium text-zinc-700 transition hover:border-zinc-400 hover:text-zinc-900 dark:border-zinc-700 dark:text-zinc-200 dark:hover:border-zinc-500"
                    target="_blank"
                    rel="noreferrer"
                  >
                    GitHub
                    <Github size={14} />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
