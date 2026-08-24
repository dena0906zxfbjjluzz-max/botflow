import { planes, WHATSAPP, WHATSAPP_MSG } from "@/lib/datos";

export function Planes() {
  return (
    <section id="planes" className="py-20 md:py-28">
      <div className="container-page">
        <div className="mx-auto max-w-3xl text-center lg:max-w-none">
          <h2 className="font-display text-3xl font-bold md:text-4xl">
            Planes simples, sin sorpresas
          </h2>
          <p className="mt-4 text-gray-400">
            Precios en soles peruanos. Setup inicial S/ 199 (incluido en la
            prueba gratis). Sin permanencia.
          </p>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {planes.map((plan) => (
            <div
              key={plan.id}
              className={`relative flex flex-col rounded-2xl p-8 ${
                plan.popular
                  ? "gradient-border border-2 bg-surface-800 shadow-xl shadow-brand-500/10"
                  : "glass"
              }`}
            >
              {plan.popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-brand-500 px-4 py-1 text-xs font-bold uppercase tracking-wide text-white">
                  Más popular
                </span>
              )}
              <h3 className="font-display text-xl font-bold">{plan.nombre}</h3>
              <p className="mt-2 text-sm text-gray-500">{plan.descripcion}</p>
              <div className="mt-6 flex items-baseline gap-1">
                <span className="font-display text-4xl font-extrabold text-brand-400">
                  S/ {plan.precio}
                </span>
                <span className="text-gray-500">/mes</span>
              </div>
              <ul className="mt-8 flex-1 space-y-3">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-sm text-gray-300">
                    <svg
                      className="mt-0.5 h-4 w-4 shrink-0 text-brand-500"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2.5}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>
              <a
                href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(`Hola, me interesa el plan ${plan.nombre} de BotFlow.`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className={`mt-8 block rounded-full py-3.5 text-center text-sm font-semibold transition ${
                  plan.popular
                    ? "bg-brand-500 text-white hover:bg-brand-600"
                    : "border border-white/15 text-gray-300 hover:border-brand-500/50 hover:text-white"
                }`}
              >
                Empezar prueba gratis
              </a>
            </div>
          ))}
        </div>

        <p className="mt-8 text-center text-sm text-gray-500">
          ¿Restaurante, inmobiliaria o tienda online?{" "}
          <a
            href={`https://wa.me/${WHATSAPP}?text=${WHATSAPP_MSG}`}
            className="text-brand-400 underline-offset-2 hover:underline"
          >
            Escríbenos
          </a>{" "}
          — armamos un plan a medida.
        </p>
      </div>
    </section>
  );
}
