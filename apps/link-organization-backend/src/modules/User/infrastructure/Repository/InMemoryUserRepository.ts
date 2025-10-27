import { User } from "../../domain/User";
import { UserRepository } from "../../domain/UserRepository";
import { UserId } from "../../domain/ValueObjects/UserId";


export class InMemoryUserRepository implements UserRepository {
    private users: User[] = [];

    async create(user: User): Promise<void> {
        this.users.push(user);
    }

    async getAll(): Promise<User[]> {
        return this.users;
    }

    async getOneById(userId: UserId): Promise<User | null> {
        return this.users.find(({ id }: User) => id.value === userId.value ) ?? null
    }

    async edit(user: User): Promise<void> {
        const index = this.users.findIndex(({ id }: User) => id.value === user.id.value );
        this.users[index] = user;
    }

    async delete(userId: UserId): Promise<void> {
        this.users = this.users.filter(({ id }: User) => id.value !== userId.value );
    }
}