import { WHATSAPP, WHATSAPP_MSG } from "@/lib/datos";

export function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden pt-28 pb-16 md:pt-32 md:pb-20">
      <div className="grid-bg absolute inset-0 opacity-50" />
      <div className="absolute -top-40 left-1/4 h-[600px] w-[600px] rounded-full bg-brand-500/10 blur-3xl" />
      <div className="absolute top-20 right-0 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl" />

      <div className="container-page relative">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16 xl:gap-20">
          <div className="text-center lg:text-left">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-brand-500/30 bg-brand-500/10 px-4 py-1.5 text-sm text-brand-400">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-500" />
              </span>
              500 bots · 20 tipos de mercado
            </div>

            <h1 className="font-display text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl xl:text-7xl xl:leading-[1.05]">
              Automatiza tu negocio.{" "}
              <span className="gradient-text">Vende mientras duermes.</span>
            </h1>

            <p className="mt-6 text-lg text-gray-400 sm:text-xl lg:max-w-xl lg:text-2xl lg:leading-relaxed">
              Bots profesionales para WhatsApp, Mercado Libre, restaurantes y
              tiendas online. Responde clientes, gestiona pedidos y monitorea
              precios — 24 horas, 7 días a la semana.
            </p>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:justify-center lg:justify-start">
              <a
                href={`https://wa.me/${WHATSAPP}?text=${WHATSAPP_MSG}`}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-brand-500 px-8 py-4 text-center font-semibold text-white shadow-lg shadow-brand-500/25 transition hover:bg-brand-600"
              >
                Prueba 7 días gratis →
              </a>
              <a
                href="#planes"
                className="rounded-full border border-white/15 px-8 py-4 text-center font-semibold text-gray-300 transition hover:border-white/30 hover:text-white"
              >
                Ver planes y precios
              </a>
            </div>

            <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
              {[
                { valor: "500+", label: "Bots especializados" },
                { valor: "24/7", label: "Atención automática" },
                { valor: "48h", label: "Instalación rápida" },
                { valor: "7 días", label: "Prueba sin costo" },
              ].map((s) => (
                <div key={s.label} className="glass rounded-2xl p-4 text-center lg:p-5">
                  <div className="font-display text-2xl font-bold text-brand-400 xl:text-3xl">
                    {s.valor}
                  </div>
                  <div className="mt-1 text-xs text-gray-500 sm:text-sm">
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mx-auto w-full max-w-xl animate-float lg:max-w-none lg:justify-self-end">
            <div className="glass rounded-3xl p-6 shadow-2xl sm:p-8">
              <div className="mb-4 flex items-center gap-2">
                <div className="h-3 w-3 rounded-full bg-green-400" />
                <span className="text-sm font-medium text-gray-400">
                  WhatsApp · Bot activo
                </span>
              </div>
              <div className="space-y-4 text-base">
                <div className="rounded-2xl rounded-tl-sm bg-surface-700 px-5 py-3 text-gray-300">
                  Hola, ¿tienen arroz costeño de 1kg?
                </div>
                <div className="ml-10 rounded-2xl rounded-tr-sm bg-brand-600/80 px-5 py-3 text-white">
                  ¡Sí! Arroz costeño 1kg — <strong>S/ 4.50</strong>. ¿Cuántas
                  unidades desea? 🛒
                </div>
                <div className="rounded-2xl rounded-tl-sm bg-surface-700 px-5 py-3 text-gray-300">
                  3 bolsas, pago con Yape
                </div>
                <div className="ml-10 rounded-2xl rounded-tr-sm bg-brand-600/80 px-5 py-3 text-white">
                  Pedido #1042 registrado. Total: <strong>S/ 13.50</strong>.
                  Te enviamos el Yape al confirmar. ✅
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
