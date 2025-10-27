// Mapeamos las rutas con los controladores
import express from 'express';
import { ExpressUserController } from './ExpressUserController';

enum version {
    v1 = 'v1'
}

enum resource {
    name = 'users'
}

const ExpressUserRouter = express.Router();
const controller = new ExpressUserController();

ExpressUserRouter.get(`/${version.v1}/${resource.name}`, controller.getAll);
ExpressUserRouter.get(`/${version.v1}/${resource.name}/:userId`, controller.getOneById);
ExpressUserRouter.post(`/${version.v1}/${resource.name}`, controller.create);
ExpressUserRouter.put(`/${version.v1}/${resource.name}/:userId`, controller.edit);
ExpressUserRouter.delete(`/${version.v1}/${resource.name}/:userId`, controller.delete);

export { ExpressUserRouter };
