# BotFlow — Landing web

Página profesional para vender bots a negocios pequeños.

## Desarrollo

```bash
cd web
npm install
cp .env.example .env.local   # tu número WhatsApp
npm run dev
```

Abre http://localhost:3000

## Variables

| Variable | Descripción |
|----------|-------------|
| `NEXT_PUBLIC_WHATSAPP` | Número con código país, ej. `51987654321` |

## Deploy (Vercel)

1. Sube el repo o conecta la carpeta `web/`
2. Root directory: `web`
3. Añade `NEXT_PUBLIC_WHATSAPP` en Environment Variables
4. Deploy

## Secciones

- Hero con demo chat WhatsApp
- 6 tipos de mercado
- 3 planes de precios (S/ 99, 199, 349)
- Cómo funciona (4 pasos)
- FAQ
- CTA WhatsApp
