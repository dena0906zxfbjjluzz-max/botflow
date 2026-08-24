export const WHATSAPP =
  process.env.NEXT_PUBLIC_WHATSAPP ?? "51964482914";
export const WHATSAPP_MSG = encodeURIComponent(
  "Hola, quiero una demo gratis de BotFlow para mi negocio."
);

export const planes = [
  {
    id: "whatsapp",
    nombre: "WhatsApp Básico",
    precio: 99,
    popular: false,
    descripcion: "Ideal para bodegas, boutiques y puestos.",
    features: [
      "Respuesta automática de precios",
      "Consulta de stock",
      "Horario de atención",
      "Hasta 500 conversaciones/mes",
      "Instalación incluida",
      "Soporte por WhatsApp",
    ],
  },
  {
    id: "pro",
    nombre: "WhatsApp Pro",
    precio: 199,
    popular: true,
    descripcion: "Para negocios que reciben muchos pedidos.",
    features: [
      "Todo lo del plan Básico",
      "Estado de pedidos automático",
      "Confirmación de pago (Yape/Plin)",
      "Menú / catálogo digital",
      "Aviso al dueño si no puede responder",
      "Conversaciones ilimitadas",
    ],
  },
  {
    id: "combo",
    nombre: "Combo Negocio",
    precio: 349,
    popular: false,
    descripcion: "WhatsApp + Mercado Libre integrados.",
    features: [
      "Todo lo del plan Pro",
      "Monitor de precios competencia ML",
      "Publicar y actualizar productos",
      "Alertas de ventas y stock",
      "Reporte semanal de métricas",
      "Prioridad en soporte",
    ],
  },
] as const;

export const mercados = [
  { emoji: "💬", titulo: "WhatsApp", desc: "Puestos, bodegas, tiendas" },
  { emoji: "🛒", titulo: "Mercado Libre", desc: "Vendedores y retailers" },
  { emoji: "🍕", titulo: "Restaurantes", desc: "Menú, delivery, reservas" },
  { emoji: "🏪", titulo: "Tienda online", desc: "Shopify, WooCommerce" },
  { emoji: "📦", titulo: "Amazon / eBay", desc: "Marketplaces globales" },
  { emoji: "📱", titulo: "Redes sociales", desc: "Instagram, Facebook" },
] as const;

export const pasos = [
  {
    num: "01",
    titulo: "Cuéntanos tu negocio",
    desc: "WhatsApp, Mercado Libre o ambos. Te asesoramos gratis.",
  },
  {
    num: "02",
    titulo: "Configuramos tus bots",
    desc: "Instalamos catálogo, respuestas y reglas en 48 horas.",
  },
  {
    num: "03",
    titulo: "Prueba 7 días gratis",
    desc: "Ves resultados reales antes de pagar nada.",
  },
  {
    num: "04",
    titulo: "Vende en automático",
    desc: "El bot trabaja 24/7. Tú te enfocas en crecer.",
  },
] as const;

export const faqs = [
  {
    p: "¿Necesito saber de tecnología?",
    r: "No. Nosotros instalamos y configuramos todo. Tú solo usas tu WhatsApp o Mercado Libre como siempre.",
  },
  {
    p: "¿Funciona en Perú y LATAM?",
    r: "Sí. Soportamos Yape, Plin, Mercado Libre Perú (MLP) y marketplaces de toda la región.",
  },
  {
    p: "¿Puedo cancelar cuando quiera?",
    r: "Sí, sin permanencia. Cancelas con un mensaje y listo.",
  },
  {
    p: "¿Qué pasa si el bot no sabe responder?",
    r: "Te avisa al instante para que tomes el control. Nunca pierdes una venta importante.",
  },
] as const;
