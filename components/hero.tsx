import { WHATSAPP, WHATSAPP_MSG } from "@/lib/datos";

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-32 pb-20 md:pt-40 md:pb-28">
      <div className="grid-bg absolute inset-0 opacity-50" />
      <div className="absolute -top-40 left-1/2 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-brand-500/10 blur-3xl" />
      <div className="absolute top-20 right-0 h-72 w-72 rounded-full bg-blue-500/10 blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-brand-500/30 bg-brand-500/10 px-4 py-1.5 text-sm text-brand-400">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-500" />
            </span>
            500 bots · 20 tipos de mercado
          </div>

          <h1 className="font-display text-4xl font-extrabold leading-tight tracking-tight md:text-6xl md:leading-[1.1]">
            Automatiza tu negocio.{" "}
            <span className="gradient-text">Vende mientras duermes.</span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-400 md:text-xl">
            Bots profesionales para WhatsApp, Mercado Libre, restaurantes y
            tiendas online. Responde clientes, gestiona pedidos y monitorea
            precios — 24 horas, 7 días a la semana.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href={`https://wa.me/${WHATSAPP}?text=${WHATSAPP_MSG}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full rounded-full bg-brand-500 px-8 py-4 text-center font-semibold text-white shadow-lg shadow-brand-500/25 transition hover:bg-brand-600 sm:w-auto"
            >
              Prueba 7 días gratis →
            </a>
            <a
              href="#planes"
              className="w-full rounded-full border border-white/15 px-8 py-4 text-center font-semibold text-gray-300 transition hover:border-white/30 hover:text-white sm:w-auto"
            >
              Ver planes y precios
            </a>
          </div>
        </div>

        <div className="mx-auto mt-16 grid max-w-4xl grid-cols-2 gap-4 md:grid-cols-4">
          {[
            { valor: "500+", label: "Bots especializados" },
            { valor: "24/7", label: "Atención automática" },
            { valor: "48h", label: "Instalación rápida" },
            { valor: "7 días", label: "Prueba sin costo" },
          ].map((s) => (
            <div
              key={s.label}
              className="glass rounded-2xl p-5 text-center"
            >
              <div className="font-display text-2xl font-bold text-brand-400 md:text-3xl">
                {s.valor}
              </div>
              <div className="mt-1 text-sm text-gray-500">{s.label}</div>
            </div>
          ))}
        </div>

        <div className="mx-auto mt-12 max-w-lg animate-float">
          <div className="glass rounded-2xl p-5 shadow-2xl">
            <div className="mb-3 flex items-center gap-2">
              <div className="h-3 w-3 rounded-full bg-green-400" />
              <span className="text-xs font-medium text-gray-400">
                WhatsApp · Bot activo
              </span>
            </div>
            <div className="space-y-3 text-sm">
              <div className="rounded-xl rounded-tl-sm bg-surface-700 px-4 py-2.5 text-gray-300">
                Hola, ¿tienen arroz costeño de 1kg?
              </div>
              <div className="ml-8 rounded-xl rounded-tr-sm bg-brand-600/80 px-4 py-2.5 text-white">
                ¡Sí! Arroz costeño 1kg — <strong>S/ 4.50</strong>. ¿Cuántas
                unidades desea? 🛒
              </div>
              <div className="rounded-xl rounded-tl-sm bg-surface-700 px-4 py-2.5 text-gray-300">
                3 bolsas, pago con Yape
              </div>
              <div className="ml-8 rounded-xl rounded-tr-sm bg-brand-600/80 px-4 py-2.5 text-white">
                Pedido #1042 registrado. Total: <strong>S/ 13.50</strong>.
                Te enviamos el Yape al confirmar. ✅
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
