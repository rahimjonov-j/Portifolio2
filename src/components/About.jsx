import { Download } from "lucide-react";
import { stack } from "../data";

export default function About() {
  return (
    <section id="about" className="px-5 py-20">
      <div className="mx-auto grid w-full max-w-6xl gap-12 md:grid-cols-[1.1fr_1fr]">
        <div className="space-y-6">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-zinc-500">
            Haqimda
          </p>
          <h2 className="text-3xl font-semibold text-zinc-900 dark:text-zinc-100">
        Front-end va Ai mutaxasis 
          </h2>
          <p className="text-base text-zinc-600 dark:text-zinc-400">
            Men foydalanuvchi ehtiyojlarini yaxshi tushunadigan, vizual tizimlarni
            kodga to‘g‘ri tarjima qiladigan frontend mutaxassisiman. Har bir
            loyihada ishlash jarayonini oddiy, tushunarli va o‘lchab bo‘ladigan
            natijaga aylantirishni yoqtiraman.
          </p>
          <p className="text-base text-zinc-600 dark:text-zinc-400">
            Jamoa bilan hamkorlikda ishlash,Jamoaviy loyihalarni realashtirishda tajribaga ega front-end dasturchi.
          </p>
          <a
            href="/resume.pdf"
            className="inline-flex items-center gap-2 rounded-full border border-zinc-300 px-5 py-2 text-sm font-medium text-zinc-700 transition hover:border-zinc-400 hover:text-zinc-900 dark:border-zinc-700 dark:text-zinc-200 dark:hover:border-zinc-500"
          >
            <Download size={16} />
            Rezyumeni yuklab olish
          </a>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
          {stack.map((item) => (
            <div
              key={item.name}
              className="rounded-2xl border border-zinc-200 bg-white/60 p-4 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900/60"
            >
              <item.icon className="mx-auto mb-3 text-zinc-700 dark:text-zinc-200" />
              <p className="text-sm font-medium text-zinc-800 dark:text-zinc-100">
                {item.name}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
