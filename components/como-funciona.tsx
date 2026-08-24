import { pasos } from "@/lib/datos";

export function ComoFunciona() {
  return (
    <section id="como-funciona" className="border-y border-white/5 bg-surface-800/50 py-20 md:py-28">
      <div className="container-page">
        <div className="mx-auto max-w-3xl text-center lg:max-w-none">
          <h2 className="font-display text-3xl font-bold md:text-4xl">
            En marcha en 4 pasos
          </h2>
          <p className="mt-4 text-gray-400">
            De la primera llamada a bots funcionando en menos de una semana.
          </p>
        </div>

        <div className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {pasos.map((p) => (
            <div key={p.num} className="relative">
              <div className="font-display text-5xl font-extrabold text-white/5">
                {p.num}
              </div>
              <h3 className="mt-2 font-display text-lg font-semibold">
                {p.titulo}
              </h3>
              <p className="mt-2 text-sm text-gray-500">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
