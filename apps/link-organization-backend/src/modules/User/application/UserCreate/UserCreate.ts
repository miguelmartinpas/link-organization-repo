import { User } from "../../domain/User";
import { UserRepository } from "../../domain/UserRepository";
import { UserCreateAt } from "../../domain/ValueObjects/UserCreateAt";
import { UserEmail } from "../../domain/ValueObjects/UserEmail";
import { UserId } from "../../domain/ValueObjects/UserId";
import { UserName } from "../../domain/ValueObjects/UserName";

export class UserCreate {
    constructor(private repository: UserRepository){}

    // debe trabajar con primitivos para que pueda escalar
    async run(id: string, name: string, email: string, createAt: Date): Promise<void> {
        // instancia y ya se valida ala hora de instancias... y el reponsable de validar es otro
        const user = new User(
            new UserId(id),
            new UserName(name),
            new UserEmail(email),
            new UserCreateAt(createAt)
        );
        return this.repository.create(user);
    }
}