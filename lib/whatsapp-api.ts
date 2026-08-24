const API = "https://graph.facebook.com/v21.0";

export function whatsappConfigurado(): boolean {
  return Boolean(
    process.env.WHATSAPP_TOKEN &&
      process.env.WHATSAPP_PHONE_ID &&
      process.env.WHATSAPP_VERIFY_TOKEN
  );
}

export async function enviarTextoWhatsApp(
  telefono: string,
  texto: string
): Promise<boolean> {
  const token = process.env.WHATSAPP_TOKEN;
  const phoneId = process.env.WHATSAPP_PHONE_ID;
  if (!token || !phoneId) return false;

  const res = await fetch(`${API}/${phoneId}/messages`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      messaging_product: "whatsapp",
      to: telefono.replace(/\D/g, ""),
      type: "text",
      text: { body: texto },
    }),
  });

  if (!res.ok) {
    console.error("WhatsApp send error:", await res.text());
    return false;
  }
  return true;
}

export async function avisarAdmin(lead: {
  telefono: string;
  nombre?: string;
  negocio?: string;
  plan?: string;
}): Promise<void> {
  const admin = process.env.WHATSAPP_ADMIN_NOTIFY?.replace(/\D/g, "");
  if (!admin || !whatsappConfigurado()) return;

  const msg = [
    "🆕 Lead BotFlow",
    `Tel: ${lead.telefono}`,
    lead.nombre ? `Nombre: ${lead.nombre}` : null,
    lead.negocio ? `Negocio: ${lead.negocio}` : null,
    lead.plan ? `Plan: ${lead.plan}` : null,
  ]
    .filter(Boolean)
    .join("\n");

  await enviarTextoWhatsApp(admin, msg);
}
