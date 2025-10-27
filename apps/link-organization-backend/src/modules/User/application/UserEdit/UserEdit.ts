import { UserNotFoundError } from "../../domain/Errors/UserNotFoundError";
import { User } from "../../domain/User";
import { UserRepository } from "../../domain/UserRepository";
import { UserCreateAt } from "../../domain/ValueObjects/UserCreateAt";
import { UserEmail } from "../../domain/ValueObjects/UserEmail";
import { UserId } from "../../domain/ValueObjects/UserId";
import { UserName } from "../../domain/ValueObjects/UserName";

export class UserEdit {
    constructor(private repository: UserRepository){}

    // debe trabajar con primitivos para que pueda escalar
    async run(id: string, name: string, email: string): Promise<void> {
        const userId = new UserId(id);
        const userExists = await this.repository.getOneById(userId);

        if (!userExists) {
            throw new UserNotFoundError('User not found');
        }
        
        const user = new User(
            new UserId(id),
            new UserName(name),
            new UserEmail(email),
            new UserCreateAt(new Date())
        );
        return this.repository.edit(user);
    }
}