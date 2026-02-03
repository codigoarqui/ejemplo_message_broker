# Message Brokers AWS: Desacoplamiento con SQS + SNS

**¡Desacopla tus servicios y escala sin fallos!** 🚀 Código completo del tutorial "Message Brokers AWS GRATIS" de Del Código a la Arquitectura.

## ¿Qué hace este repo?
Ejemplo práctico de **Producer → SNS Topic → SQS Queues → Consumers** en AWS:
- **api-pedidos**: API Express que recibe pedidos y publica evento via SNS.
- **servicio-notificaciones**: Consumer SQS que envía emails (simulado).
- **servicio-reportes**: Consumer SQS que genera métricas (simulado).

**Problema resuelto**: Comunicación síncrona bloquea tu API. Solución: Asíncrona con ACK y resiliencia.

## Setup Rápido (Capa Gratuita AWS)
1. Crea cuenta AWS Free Tier.
2. **SQS Queues** (Standard):
   - `pedidos-notificaciones`
   - `pedidos-reportes`
3. **SNS Topic** (Standard): `pedidos-topic`.
4. Suscribe queues al topic.
5. Copia ARNs/URLs a `.env`.
6. Crea Access Keys IAM (solo para dev local).

```bash
# Clona y instala (cada carpeta)
npm install
cp .env.example .env  # Edita con tus AWS vars
npm run dev
```

7. Prueba: 
```bash
curl --location 'http://localhost:3000/api/pedidos' \
--header 'Content-Type: application/json' \
--data '{
    "usuarioId": 123456,
    "total": 10000
}'
```

   - SNS replica evento.
   - Consumers procesan en paralelo.

## 🔧 Dependencias Clave
| Carpeta | Paquetes Principales |
|---------|----------------------|
| api-pedidos | `@aws-sdk/client-sns`, `express`, `dotenv`, `uuid`  |
| notificaciones/reportes | `@aws-sdk/client-sqs`, `sqs-consumer`, `dotenv` |

## ⚠️ Notas Importantes
- **Dev Local**: Usa Access Keys. **Producción**: IAM Roles (nunca keys estáticas).
- **SQS Standard**: Best-effort order, at-least-once delivery. Usa FIFO si orden estricto.
- **Long Polling**: `waitTimeSeconds: 20` reduce costos.
- **Free Tier**: 1M requests/mes SQS/SNS gratis.

## 🎥 Video Tutorial
- [Ver en YouTube](https://youtu.be/oAMFXx3bgz8)

**¡Estrella ⭐ y comparte si te ayudó a desacoplar tu código!** 💻  
Hecho con ❤️ por codigoarquitectura – Suscríbete: [canal link](https://www.youtube.com/@CodigoArquitectura)