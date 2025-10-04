import { Transaction } from "../../../models";

export interface ITransactionRepository {
  addTransaction(transaction: Transaction): void;

  getTransactionsByUserId(userId: string): Transaction[];

  getAllTransactions(): Transaction[];
}
