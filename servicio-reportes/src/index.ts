import { Consumer } from 'sqs-consumer';
import { SQSClient } from '@aws-sdk/client-sqs';
import { Pedido } from "./types/Pedido";
import dotenv from "dotenv";
import path from 'path';

dotenv.config({ path: path.resolve(__dirname, '../../.env') });

const queueUrl = process.env.SQS_REPORTES_QUEUE_URL as string;

const app = Consumer.create({
  queueUrl: queueUrl,
  waitTimeSeconds: 20, 
  handleMessage: async (message) => {
    if (!message.Body) return;

    const payload = JSON.parse(message.Body);
    const inner = typeof payload.Message === "string" 
      ? JSON.parse(payload.Message) 
      : payload;

    if (inner.type === "PedidoCreado") {
      const pedido: Pedido = inner.data;
      console.log(`[REPORTES] Registrando pedido para métricas: ${pedido.id}`);
      
      await new Promise((resolve) => setTimeout(resolve, 300));
    }
    
    return message;
  },
  sqs: new SQSClient({ region: process.env.AWS_REGION })
});

app.on('error', (err) => console.error('[REPORTES] Error:', err.message));
app.on('processing_error', (err) => console.error('[REPORTES] Error de procesamiento:', err.message));

app.start();
console.log('Servicio de reportes en puerto 3002');
console.log('Consumidor de reportes iniciado...');