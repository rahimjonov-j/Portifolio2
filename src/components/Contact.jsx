import { useState } from "react";

const CONTACT_EMAIL = "javohirrahimjonov546@gmail.com";

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState({
    type: "",
    message: "",
  });

  async function handleSubmit(event) {
    event.preventDefault();
    setIsSubmitting(true);
    setStatus({ type: "", message: "" });

    const form = event.currentTarget;
    const formData = new FormData(form);

    const payload = {
      name: formData.get("name"),
      email: formData.get("email"),
      message: formData.get("message"),
      _subject: "Portfolio saytidan yangi xabar",
      _captcha: "false",
      _template: "table",
    };

    try {
      const response = await fetch(
        `https://formsubmit.co/ajax/${CONTACT_EMAIL}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify(payload),
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Xabar yuborilmadi.");
      }

      setStatus({
        type: "success",
        message:
          "Xabar yuborildi. Tez orada emailingizga javob  beriladi.",
      });
      form.reset();
    } catch (error) {
      setStatus({
        type: "error",
        message:
          error.message ||
          "Xatolik yuz berdi. Iltimos, qayta urinib ko'ring.",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section id="contact" className="px-5 py-20">
      <div className="mx-auto w-full max-w-6xl">
        <div className="grid gap-10 rounded-3xl border border-zinc-200 bg-white/80 p-8 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/70 md:grid-cols-[1.1fr_1fr]">
          <div className="space-y-4">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-zinc-500">
              Aloqa
            </p>
            <h2 className="text-3xl font-semibold text-zinc-900 dark:text-zinc-100">
              Keling, loyihangizni gaplashamiz
            </h2>
            <p className="text-base text-zinc-600 dark:text-zinc-400">
              Yangi mahsulot, dizayn yoki frontend tizimi bo'yicha yordam kerak
              bo'lsa, qisqacha yozib qoldiring. Xabar formadan yuborilgach,
              to'g'ridan-to'g'ri emailingizga yetib boradi.
            </p>
            <div className="text-sm text-zinc-600 dark:text-zinc-400">
              Email:{" "}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="font-medium text-zinc-900 dark:text-white"
              >
                {CONTACT_EMAIL}
              </a>
            </div>
          </div>

          <form className="grid gap-4" onSubmit={handleSubmit}>
            <input
              type="text"
              name="name"
              placeholder="Ismingiz"
              className="w-full rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-sm text-zinc-700 shadow-sm outline-none transition focus:border-zinc-400 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:focus:border-zinc-500"
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Email manzil"
              className="w-full rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-sm text-zinc-700 shadow-sm outline-none transition focus:border-zinc-400 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:focus:border-zinc-500"
              required
            />
            <textarea
              name="message"
              rows={5}
              placeholder="Loyiha haqida qisqacha..."
              className="w-full rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-sm text-zinc-700 shadow-sm outline-none transition focus:border-zinc-400 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:focus:border-zinc-500"
              required
            />
            <input
              type="text"
              name="_honey"
              className="hidden"
              tabIndex="-1"
              autoComplete="off"
            />

            {status.message ? (
              <p
                className={`text-sm ${
                  status.type === "success"
                    ? "text-emerald-600 dark:text-emerald-400"
                    : "text-rose-600 dark:text-rose-400"
                }`}
              >
                {status.message}
              </p>
            ) : null}

            <button
              type="submit"
              disabled={isSubmitting}
              className="rounded-full bg-zinc-900 px-6 py-3 text-sm font-medium text-white transition hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-70 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200"
            >
              {isSubmitting ? "Yuborilmoqda..." : "Xabar yuborish"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
