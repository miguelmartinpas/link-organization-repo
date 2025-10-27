import { UserCreateAt } from "./ValueObjects/UserCreateAt";
import { UserEmail } from "./ValueObjects/UserEmail";
import { UserId } from "./ValueObjects/UserId";
import { UserName } from "./ValueObjects/UserName";

// Entidad de dominio -- ¿Que es un user?
export class User {
    id: UserId;
    name: UserName;
    email:UserEmail;
    createAt: UserCreateAt;

    constructor(id: UserId, name: UserName, email: UserEmail, createAt: UserCreateAt) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.createAt = createAt;
    }

    // metodos sencillos sin reglas de negocio
    public mapToPrimitives() {
        return {
            id: this.id.value,
            name: this.name.value,
            email: this.email.value,
            createAt: this.createAt.value.toISOString(),
        }
    }
}