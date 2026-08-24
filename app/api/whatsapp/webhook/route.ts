import { NextRequest, NextResponse } from "next/server";
import { procesarMensaje } from "@/lib/bot-logica";
import {
  avisarAdmin,
  enviarTextoWhatsApp,
  whatsappConfigurado,
} from "@/lib/whatsapp-api";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Verificación webhook Meta */
export async function GET(req: NextRequest) {
  const mode = req.nextUrl.searchParams.get("hub.mode");
  const token = req.nextUrl.searchParams.get("hub.verify_token");
  const challenge = req.nextUrl.searchParams.get("hub.challenge");
  const verify = process.env.WHATSAPP_VERIFY_TOKEN ?? "botflow";

  if (mode === "subscribe" && token === verify && challenge) {
    return new NextResponse(challenge, { status: 200 });
  }
  return NextResponse.json({ error: "Forbidden" }, { status: 403 });
}

type MetaMessage = {
  from: string;
  id: string;
  type: string;
  text?: { body: string };
};

/** Recibe mensajes y responde con el bot */
export async function POST(req: NextRequest) {
  if (!whatsappConfigurado()) {
    return NextResponse.json({ ok: true, modo: "sin_token" });
  }

  try {
    const body = await req.json();
    const entries = body.entry ?? [];

    for (const entry of entries) {
      for (const change of entry.changes ?? []) {
        const value = change.value;
        if (!value?.messages) continue;

        for (const msg of value.messages as MetaMessage[]) {
          if (msg.type !== "text" || !msg.text?.body) continue;

          const { respuesta, lead } = procesarMensaje(msg.from, msg.text.body);
          await enviarTextoWhatsApp(msg.from, respuesta);

          if (lead) {
            await avisarAdmin({
              telefono: lead.telefono,
              nombre: lead.nombre,
              negocio: lead.negocio,
              plan: lead.plan,
            });
          }
        }
      }
    }

    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error("Webhook WhatsApp:", e);
    return NextResponse.json({ ok: true });
  }
}
