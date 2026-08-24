import { mercados } from "@/lib/datos";

export function Servicios() {
  return (
    <section id="servicios" className="py-20 md:py-28">
      <div className="container-page">
        <div className="mx-auto max-w-3xl text-center lg:max-w-none">
          <h2 className="font-display text-3xl font-bold md:text-4xl">
            Un bot para cada mercado
          </h2>
          <p className="mt-4 text-gray-400">
            No importa tu rubro — tenemos automatización lista para activar en
            días, no meses.
          </p>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {mercados.map((m) => (
            <div
              key={m.titulo}
              className="group glass rounded-2xl p-6 transition hover:border-brand-500/30 hover:bg-white/[0.07]"
            >
              <div className="text-3xl">{m.emoji}</div>
              <h3 className="mt-4 font-display text-lg font-semibold">
                {m.titulo}
              </h3>
              <p className="mt-2 text-sm text-gray-500">{m.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {[
            {
              titulo: "Respuestas instantáneas",
              desc: "Tus clientes no esperan. El bot responde en segundos, siempre con tu tono y precios.",
            },
            {
              titulo: "Sin contratar personal",
              desc: "Un bot cuesta menos que medio día de un empleado y trabaja las 24 horas.",
            },
            {
              titulo: "Instalación incluida",
              desc: "Configuramos catálogo, reglas y conexiones. Tú no tocas código.",
            },
          ].map((f) => (
            <div key={f.titulo} className="rounded-2xl border border-white/5 p-6">
              <div className="mb-3 h-1 w-10 rounded-full bg-brand-500" />
              <h3 className="font-semibold">{f.titulo}</h3>
              <p className="mt-2 text-sm text-gray-500">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
