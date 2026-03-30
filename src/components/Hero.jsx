import { useEffect, useMemo, useState } from "react";
import { ArrowRight, Sparkles } from "lucide-react";

const WORDS = ["Frontend Developer", "Prompt Engineer", "Creative Engineer"];

export default function Hero() {
  const [display, setDisplay] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const currentWord = useMemo(
    () => WORDS[wordIndex % WORDS.length],
    [wordIndex]
  );

  useEffect(() => {
    const speed = isDeleting ? 40 : 70;
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        const next = currentWord.slice(0, display.length + 1);
        setDisplay(next);
        if (next === currentWord) {
          setTimeout(() => setIsDeleting(true), 1000);
        }
      } else {
        const next = currentWord.slice(0, display.length - 1);
        setDisplay(next);
        if (next === "") {
          setIsDeleting(false);
          setWordIndex((prev) => prev + 1);
        }
      }
    }, speed);
    return () => clearTimeout(timeout);
  }, [currentWord, display, isDeleting]);

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden px-5 pt-28"
    >
      <div className="absolute -left-20 top-10 h-72 w-72 rounded-full bg-amber-200/30 blur-3xl dark:bg-amber-400/10" />
      <div className="absolute -right-32 bottom-10 h-80 w-80 rounded-full bg-sky-200/40 blur-3xl dark:bg-sky-500/10" />
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8">
        <div className="inline-flex w-fit items-center gap-2 rounded-full border border-zinc-200 bg-white/70 px-4 py-2 text-xs text-zinc-600 shadow-sm dark:border-zinc-700 dark:bg-zinc-900/60 dark:text-zinc-300">
          <Sparkles size={14} />
          Ochiq, tezkor va zamonaviy UI lar
        </div>
        <div className="space-y-5">
          <h1 className="text-4xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100 sm:text-5xl md:text-6xl">
            Salom, men Javohirman 
          </h1>
          <p className="text-xl text-zinc-700 dark:text-zinc-300">
            Men{" "}
            <span className="font-semibold text-zinc-900 dark:text-white">
              {display}
            </span>
            <span className="animate-pulse text-zinc-500">|</span>
          </p>
          <p className="max-w-2xl text-base text-zinc-600 dark:text-zinc-400">
            Mahsulot g‘oyasidan boshlab, dizayn va interaktiv frontendlargacha
            to‘liq jarayonni yo‘lga qo‘yaman. Maqsadim — chiroyli, tezkor va
            biznesga foydali tajriba yaratish.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <a
            href="#projects"
            className="inline-flex items-center gap-2 rounded-full bg-zinc-900 px-6 py-3 text-sm font-medium text-white transition hover:bg-zinc-800 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200"
          >
            Ishlarimni ko‘rish
            <ArrowRight size={16} />
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full border border-zinc-300 px-6 py-3 text-sm font-medium text-zinc-700 transition hover:border-zinc-400 hover:text-zinc-900 dark:border-zinc-700 dark:text-zinc-300 dark:hover:border-zinc-500"
          >
            Aloqaga chiqish
          </a>
        </div>
      </div>
    </section>
  );
}
