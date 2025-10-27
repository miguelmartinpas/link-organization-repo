import { User } from "../../domain/User";
import { UserRepository } from "../../domain/UserRepository";


export class UserGetAll {
    constructor(private repository: UserRepository){}

    // debe trabajar con primitivos para que pueda escalar
    async run(): Promise<User[]> {
        return this.repository.getAll();
    }
}