# Bot WhatsApp BotFlow

Cuando conectes Meta Cloud API, el bot responde solo en tu WhatsApp Business **914 642 728**.

## Qué hace el bot

1. Cliente escribe → menú automático
2. Opciones: demo, precios, tipos de negocio, hablar con persona
3. Captura **leads** (nombre, negocio, teléfono)
4. Te avisa a tu WhatsApp personal cuando hay lead nuevo

## Configurar Meta (gratis)

1. [developers.facebook.com](https://developers.facebook.com) → App **Business** → **WhatsApp**
2. Añade tu número Business **914642728**
3. Copia **Token** y **Phone number ID**
4. Webhook URL:
   ```
   https://botflow-pe.vercel.app/api/whatsapp/webhook
   ```
5. Verify token: `botflow` (o el que pongas en `WHATSAPP_VERIFY_TOKEN`)
6. Suscríbete a: `messages`

## Variables en Vercel

| Variable | Valor |
|----------|--------|
| `WHATSAPP_TOKEN` | Token de Meta |
| `WHATSAPP_PHONE_ID` | ID del número |
| `WHATSAPP_VERIFY_TOKEN` | `botflow` |
| `WHATSAPP_ADMIN_NOTIFY` | `51964482914` (tu personal, avisos) |
| `BOTFLOW_ADMIN_KEY` | clave secreta para ver leads |

## Ver leads capturados

```
https://botflow-pe.vercel.app/api/leads?key=TU_CLAVE
```

## Probar sin Meta

El bot solo responde automático cuando Meta envía mensajes al webhook. Sin token, la web sigue abriendo WhatsApp con mensaje prellenado.
