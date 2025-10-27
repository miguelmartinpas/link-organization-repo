import { User } from "./User";
import { UserId } from "./ValueObjects/UserId";

export interface UserRepository {
    create(user: User): Promise<void>;
    getAll(): Promise<User[]>;
    getOneById(userId: UserId): Promise<User|null>;
    edit(user: User): Promise<void>;
    delete(userId: UserId): Promise<void>;
}