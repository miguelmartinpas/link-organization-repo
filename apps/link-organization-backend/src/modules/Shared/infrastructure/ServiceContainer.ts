import { UserCreate } from "../../User/application/UserCreate/UserCreate";
import { UserDelete } from "../../User/application/UserDelete/UserDelete";
import { UserEdit } from "../../User/application/UserEdit/UserEdit";
import { UserGetAll } from "../../User/application/UserGetAll/UserGetAll";
import { UserGetOneById } from "../../User/application/UserGetOneById/UserGetOneById";
import { InMemoryUserRepository } from "../../User/infrastructure/Repository/InMemoryUserRepository";

// Podriamos cambiar al de postgress o mysql.. o el que sea
const useRepository = new InMemoryUserRepository;

// Contenedor global de servicios
export const ServiceContainer = {
    user: {
        getAll: new UserGetAll(useRepository),
        getOneById: new UserGetOneById(useRepository),
        create: new UserCreate(useRepository),
        edit: new UserEdit(useRepository),
        delete: new UserDelete(useRepository),
    }
}