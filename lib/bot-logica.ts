export type Paso =
  | "inicio"
  | "menu"
  | "demo_negocio"
  | "demo_nombre"
  | "precios"
  | "humano";

export type Sesion = {
  telefono: string;
  paso: Paso;
  nombre?: string;
  negocio?: string;
  plan?: string;
  actualizado: number;
};

export type Lead = {
  telefono: string;
  nombre?: string;
  negocio?: string;
  plan?: string;
  origen: string;
  creado: string;
};

const sesiones = new Map<string, Sesion>();
const leads: Lead[] = [];

const TTL_MS = 1000 * 60 * 60 * 24;

export function obtenerSesion(telefono: string): Sesion {
  const key = telefono.replace(/\D/g, "");
  const prev = sesiones.get(key);
  if (prev && Date.now() - prev.actualizado < TTL_MS) return prev;
  const nueva: Sesion = {
    telefono: key,
    paso: "inicio",
    actualizado: Date.now(),
  };
  sesiones.set(key, nueva);
  return nueva;
}

export function guardarSesion(s: Sesion): void {
  s.actualizado = Date.now();
  sesiones.set(s.telefono.replace(/\D/g, ""), s);
}

export function guardarLead(lead: Omit<Lead, "creado">): Lead {
  const row: Lead = { ...lead, creado: new Date().toISOString() };
  leads.unshift(row);
  if (leads.length > 500) leads.pop();
  console.info("[lead]", JSON.stringify(row));
  return row;
}

export function listarLeads(): Lead[] {
  return [...leads];
}

function normalizar(texto: string): string {
  return texto.trim().toLowerCase();
}

function esOpcion(texto: string, ...opciones: string[]): boolean {
  const t = normalizar(texto);
  return opciones.some((o) => t === o || t.includes(o));
}

const MENU = `¡Hola! Soy el asistente de *BotFlow* 🤖

Automatizamos WhatsApp y Mercado Libre para negocios.

Responde con un número:
*1* — Demo gratis 7 días
*2* — Ver planes y precios
*3* — Qué tipo de negocio atienden
*4* — Hablar con una persona

También puedes escribir *demo* o *precio*.`;

const PRECIOS = `📋 *Planes BotFlow* (soles/mes)

*1. WhatsApp Básico* — S/ 99
Precios, stock, horario. Ideal bodegas.

*2. WhatsApp Pro* — S/ 199 ⭐
Pedidos, Yape/Plin, catálogo, aviso al dueño.

*3. Combo Negocio* — S/ 349
WhatsApp + Mercado Libre integrados.

✅ Instalación incluida · 7 días gratis · Sin permanencia

¿Quieres la demo? Escribe *1*`;

const MERCADOS = `Atendemos:
• Bodegas y puestos (WhatsApp)
• Vendedores Mercado Libre
• Restaurantes y delivery
• Tiendas online (Shopify, etc.)

¿Te interesa la demo gratis? Escribe *1*`;

export type ResultadoBot = {
  respuesta: string;
  sesion: Sesion;
  lead?: Lead;
};

export function procesarMensaje(telefono: string, texto: string): ResultadoBot {
  const sesion = obtenerSesion(telefono);
  const t = normalizar(texto);
  let lead: Lead | undefined;

  if (sesion.paso === "inicio" || esOpcion(t, "hola", "buenas", "info", "menu", "ayuda")) {
    sesion.paso = "menu";
    guardarSesion(sesion);
    return { respuesta: MENU, sesion };
  }

  if (sesion.paso === "menu") {
    if (esOpcion(t, "1", "demo", "prueba", "gratis")) {
      sesion.paso = "demo_negocio";
      guardarSesion(sesion);
      return {
        respuesta:
          "¡Genial! 🎉 ¿Qué tipo de negocio tienes?\n(ej: bodega, mercado libre, restaurante, tienda online)",
        sesion,
      };
    }
    if (esOpcion(t, "2", "precio", "precios", "plan", "planes")) {
      sesion.paso = "precios";
      guardarSesion(sesion);
      return { respuesta: PRECIOS, sesion };
    }
    if (esOpcion(t, "3", "negocio", "mercado", "rubro")) {
      guardarSesion(sesion);
      return { respuesta: MERCADOS, sesion };
    }
    if (esOpcion(t, "4", "humano", "persona", "asesor")) {
      sesion.paso = "humano";
      guardarSesion(sesion);
      lead = guardarLead({
        telefono: sesion.telefono,
        origen: "solicitud_humano",
        plan: sesion.plan,
        negocio: sesion.negocio,
        nombre: sesion.nombre,
      });
      return {
        respuesta:
          "Perfecto. Un asesor te contactará pronto por este mismo WhatsApp. ⏳",
        sesion,
        lead,
      };
    }
    guardarSesion(sesion);
    return {
      respuesta: "No entendí 🤔 Responde *1*, *2*, *3* o *4*.\n\n" + MENU,
      sesion,
    };
  }

  if (sesion.paso === "demo_negocio") {
    sesion.negocio = texto.trim().slice(0, 120);
    sesion.paso = "demo_nombre";
    guardarSesion(sesion);
    return {
      respuesta: `Anotado: *${sesion.negocio}* ✅\n¿Cómo te llamas o nombre del negocio?`,
      sesion,
    };
  }

  if (sesion.paso === "demo_nombre") {
    sesion.nombre = texto.trim().slice(0, 80);
    sesion.paso = "menu";
    guardarSesion(sesion);
    lead = guardarLead({
      telefono: sesion.telefono,
      nombre: sesion.nombre,
      negocio: sesion.negocio,
      origen: "demo_solicitada",
      plan: "7 días gratis",
    });
    return {
      respuesta: `Gracias *${sesion.nombre}* 🙌

Tu demo gratis está registrada.
En 48 h activamos tu bot para *${sesion.negocio}*.

Te escribimos por aquí para confirmar.
¿Alguna duda? Escribe *4* para hablar con una persona.`,
      sesion,
      lead,
    };
  }

  if (sesion.paso === "precios" && esOpcion(t, "1", "demo", "si", "sí")) {
    sesion.paso = "demo_negocio";
    guardarSesion(sesion);
    return {
      respuesta: "¿Qué tipo de negocio tienes?",
      sesion,
    };
  }

  sesion.paso = "menu";
  guardarSesion(sesion);
  return { respuesta: MENU, sesion };
}
