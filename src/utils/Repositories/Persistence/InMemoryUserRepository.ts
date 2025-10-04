import { User } from "../../../models";
import { IUserRepository } from "../Contracts/IUserRepository";
export class InMemoryUserRepository implements IUserRepository {
  protected users: Map<string, User> = new Map();
  saveUser(user: User): void {
    this.users.set(user.id, user);
  }
  getUserByApiKey(apiKey: string): User | undefined {
    return Array.from(this.users.values()).find(
      (user) => user.apiKey === apiKey
    );
  }

  getUserById(id: string): User | undefined {
    return this.users.get(id);
  }

  updateUser(user: User): void {
    this.users.set(user.id, user);
  }
}
