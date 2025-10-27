import { UserNotFoundError } from "../../domain/Errors/UserNotFoundError";
import { User } from "../../domain/User";
import { UserRepository } from "../../domain/UserRepository";
import { UserId } from "../../domain/ValueObjects/UserId";


export class UserGetOneById {
    constructor(private repository: UserRepository){}

    // debe trabajar con primitivos para que pueda escalar
    async run(id: string): Promise<User> {
        const user = await this.repository.getOneById(new UserId(id));

        if (!user) {
            throw new UserNotFoundError('User not found');
        }

        return user as unknown as User;

    }
}