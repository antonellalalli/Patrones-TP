import { Transaction } from "../../../models";
import { ITransactionRepository } from "../Contracts/ITransactionRepository";

export class InMemoryTransactionRepository implements ITransactionRepository {
  private transactions: Transaction[] = [];
  addTransaction(transaction: Transaction): void {
    this.transactions.push(transaction);
  }

  getTransactionsByUserId(userId: string): Transaction[] {
    return this.transactions.filter((t) => t.userId === userId);
  }

  getAllTransactions(): Transaction[] {
    return [...this.transactions];
  }
}
