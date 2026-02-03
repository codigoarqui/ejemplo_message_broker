import { Router, Request, Response } from "express";
import { snsClient } from "./config/aws";
import { Pedido } from "./types/Pedido";
import { v4 as uuid } from "uuid";
import { PublishCommand } from "@aws-sdk/client-sns";

const router = Router();

router.post("/pedidos", async (req: Request, res: Response) => {
  try {
    const { usuarioId, total } = req.body;

    const pedido: Pedido = {
      id: uuid(),
      usuarioId,
      total,
      fechaCreacion: new Date().toISOString()
    };

    const messageBody = JSON.stringify({
      type: "PedidoCreado",
      data: pedido
    });

    const command = new PublishCommand({
      TopicArn: process.env.SNS_TOPIC_ARN,
      Message: messageBody
    });

    await snsClient.send(command);

    console.log("[API] Pedido creado y publicado en SNS:", pedido.id);

    return res.status(201).json({
      message: "Pedido creado y evento publicado",
      pedido
    });
  } catch (error) {
    console.error("[API] Error al crear pedido:", error);
    return res.status(500).json({ message: "Error interno" });
  }
});

export default router;
