import { UserNotFoundError } from "../../domain/Errors/UserNotFoundError";
import { UserRepository } from "../../domain/UserRepository";
import { UserId } from "../../domain/ValueObjects/UserId";

export class UserDelete {
    constructor(private repository: UserRepository){}

    // debe trabajar con primitivos para que pueda escalar
    async run(id: string): Promise<void> {
        const userId = new UserId(id);
        const userExists = await this.repository.getOneById(userId);

        if (!userExists) {
            throw new UserNotFoundError('User not found');
        }

        return this.repository.delete(userId);
    }
}