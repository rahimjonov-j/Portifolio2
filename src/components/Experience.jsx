import { experience } from "../data";

export default function Experience() {
  return (
    <section id="experience" className="px-5 py-20">
      <div className="mx-auto w-full max-w-6xl space-y-8">
        <div className="space-y-3">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-zinc-500">
            Tajriba
          </p>
          <h2 className="text-3xl font-semibold text-zinc-900 dark:text-zinc-100">
            Professional yo‘l
          </h2>
        </div>
        <div className="relative space-y-8 border-l border-zinc-200 pl-6 dark:border-zinc-800">
          {experience.map((item) => (
            <div key={item.company} className="relative">
              <div className="absolute -left-[11px] top-2 h-5 w-5 rounded-full border-2 border-zinc-900 bg-white dark:border-white dark:bg-zinc-900" />
              <div className="rounded-2xl border border-zinc-200 bg-white/70 p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/60">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                      {item.company}
                    </h3>
                    <p className="text-sm text-zinc-600 dark:text-zinc-400">
                      {item.role}
                    </p>
                  </div>
                  <span className="text-xs font-medium uppercase tracking-wide text-zinc-500">
                    {item.date}
                  </span>
                </div>
                <ul className="mt-4 space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
                  {item.achievements.map((achievement) => (
                    <li key={achievement}>• {achievement}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
