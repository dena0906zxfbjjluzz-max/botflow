import { WHATSAPP, WHATSAPP_MSG } from "@/lib/datos";

export function Cta() {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-600 to-emerald-800 px-8 py-16 text-center md:px-16">
          <div className="absolute inset-0 grid-bg opacity-30" />
          <div className="relative">
            <h2 className="font-display text-3xl font-bold text-white md:text-4xl">
              ¿Listo para no perder más ventas?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-emerald-100">
              Agenda tu demo gratis hoy. Sin tarjeta, sin compromiso. En 48
              horas tu bot puede estar respondiendo clientes.
            </p>
            <a
              href={`https://wa.me/${WHATSAPP}?text=${WHATSAPP_MSG}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-block rounded-full bg-white px-8 py-4 font-semibold text-brand-700 transition hover:bg-gray-100"
            >
              Hablar por WhatsApp →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-white/5 py-12">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-6 md:flex-row">
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-500 text-sm font-bold text-white">
            B
          </span>
          <span className="font-display font-bold">
            Bot<span className="text-brand-400">Flow</span>
          </span>
        </div>
        <p className="text-sm text-gray-500">
          © {new Date().getFullYear()} BotFlow. Automatización para negocios
          en LATAM.
        </p>
        <div className="flex gap-6 text-sm text-gray-500">
          <a href="#planes" className="hover:text-gray-300">
            Planes
          </a>
          <a
            href={`https://wa.me/${WHATSAPP}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-gray-300"
          >
            Contacto
          </a>
        </div>
      </div>
    </footer>
  );
}
