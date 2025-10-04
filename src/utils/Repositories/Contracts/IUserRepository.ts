import { User } from "../../../models";
export interface IUserRepository {
  getUserByApiKey(apiKey: string): User | undefined;
  getUserById(id: string): User | undefined;
  saveUser(user: User): void;
  updateUser(user: User): void;
}
