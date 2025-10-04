import { Request, Response } from "express";
import { TradingService } from "../services/TradingService/TradingService";
import { Transaction } from "../models";
import { OrderType } from "../services/TradingService/enum";
export class TradingController {
  constructor(private tradingService: TradingService) {}
  async buyAsset(req: Request, res: Response) {
    try {
      const user = req.user;
      const { symbol, quantity } = req.body;

      // Validaciones adicionales específicas de compra
      if (!symbol || typeof symbol !== "string") {
        return res.status(400).json({
          error: "Símbolo requerido",
          message: "El símbolo del activo es requerido",
        });
      }

      if (!quantity || typeof quantity !== "number" || quantity <= 0) {
        return res.status(400).json({
          error: "Cantidad inválida",
          message: "La cantidad debe ser un número mayor a 0",
        });
      }

      // Ejecutar orden de compra
      //Aca va la transaccion
      const transaction = await this.tradingService.executeBuyOrder(
        user.id,
        symbol.toUpperCase(),
        quantity,
        OrderType.BUY
      );

      res.status(201).json({
        message: "Orden de compra ejecutada exitosamente",
        transaction: {
          id: transaction.id,
          type: transaction.type,
          symbol: transaction.symbol,
          quantity: transaction.quantity,
          price: transaction.price,
          fees: transaction.fees,
          timestamp: transaction.timestamp,
          status: transaction.status,
        },
      });
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : "Error desconocido";
      const statusCode = errorMessage.includes("Activo no encontrado")
        ? 404
        : 400;
      res.status(statusCode).json({
        error: "Error en orden de compra",
        message: errorMessage,
      });
    }
  }

  async sellAsset(req: Request, res: Response) {
    try {
      const user = req.user;
      const { symbol, quantity } = req.body;

      if (!symbol || typeof symbol !== "string") {
        return res.status(400).json({
          error: "Símbolo requerido",
          message: "El símbolo del activo es requerido",
        });
      }

      if (!quantity || typeof quantity !== "number" || quantity <= 0) {
        return res.status(400).json({
          error: "Cantidad inválida",
          message: "La cantidad debe ser un número mayor a 0",
        });
      }

      // Ejecutar orden de venta
      const transaction = await this.tradingService.executeSellOrder(
        user.id,
        symbol.toUpperCase(),
        quantity,
        OrderType.SELL
      );

      res.status(201).json({
        message: "Orden de venta ejecutada exitosamente",
        transaction: {
          id: transaction.id,
          type: transaction.type,
          symbol: transaction.symbol,
          quantity: transaction.quantity,
          price: transaction.price,
          fees: transaction.fees,
          timestamp: transaction.timestamp,
          status: transaction.status,
        },
      });
    } catch (error) {
      res.status(400).json({
        error: "Error en orden de venta",
        message: error instanceof Error ? error.message : "Error desconocido",
      });
    }
  }

  async getTransactionHistory(req: Request, res: Response) {
    try {
      const user = req.user;
      const transactions = this.tradingService.getTransactionHistory(user.id);

      res.json({
        transactions: transactions.map((transaction: Transaction) => ({
          id: transaction.id,
          type: transaction.type,
          symbol: transaction.symbol,
          quantity: transaction.quantity,
          price: transaction.price,
          fees: transaction.fees,
          timestamp: transaction.timestamp,
          status: transaction.status,
        })),
      });
    } catch (error) {
      res.status(500).json({
        error: "Error al obtener historial",
        message: error instanceof Error ? error.message : "Error desconocido",
      });
    }
  }
}
