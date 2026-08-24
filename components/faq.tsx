import { faqs } from "@/lib/datos";

export function Faq() {
  return (
    <section id="faq" className="py-20 md:py-28">
      <div className="container-page container-narrow">
        <h2 className="text-center font-display text-3xl font-bold md:text-4xl">
          Preguntas frecuentes
        </h2>
        <div className="mt-12 space-y-4">
          {faqs.map((f) => (
            <details
              key={f.p}
              className="group glass rounded-2xl px-6 py-4 open:bg-white/[0.07]"
            >
              <summary className="cursor-pointer list-none font-semibold marker:content-none [&::-webkit-details-marker]:hidden">
                <span className="flex items-center justify-between gap-4">
                  {f.p}
                  <span className="text-brand-400 transition group-open:rotate-45">
                    +
                  </span>
                </span>
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-gray-400">{f.r}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
