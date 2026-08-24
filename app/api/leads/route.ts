import { NextResponse } from "next/server";
import { listarLeads } from "@/lib/bot-logica";
import { whatsappConfigurado } from "@/lib/whatsapp-api";

export const dynamic = "force-dynamic";

/** Estado del bot (solo admin con clave) */
export async function GET(req: Request) {
  const clave = new URL(req.url).searchParams.get("key");
  const adminKey = process.env.BOTFLOW_ADMIN_KEY;

  if (!adminKey || clave !== adminKey) {
    return NextResponse.json({ error: "No autorizado" }, { status: 401 });
  }

  return NextResponse.json({
    whatsapp_api: whatsappConfigurado(),
    webhook: "/api/whatsapp/webhook",
    leads_recientes: listarLeads().slice(0, 50),
  });
}
