import { NextFunction, Request, Response } from 'express';
import { UserNotFoundError } from '../../domain/Errors/UserNotFoundError';
import { ServiceContainer } from '../../../../modules/Shared/infrastructure/ServiceContainer';

export class ExpressUserController {
    async getAll(req: Request, res: Response, next: NextFunction) {
        try{
            const users = await ServiceContainer.user.getAll.run();

            return res.json(users.map(user => user.mapToPrimitives())).status(200);
        } catch (error) {
            return next(error)
        }
    }

    async getOneById(req: Request, res: Response, next: NextFunction) {
        // Hacen falta validaciones de infraesctructura (además de la de domain)
        try {
            const user = await ServiceContainer.user.getOneById.run(req.params.userId);

            return res.json(user.mapToPrimitives()).status(200)
        
        }catch (error) {
            if (error instanceof UserNotFoundError){
                return res.status(404).send('Not user found!');
            }
            return next(error)
        }
    }

    async create(req: Request, res: Response, next: NextFunction) {
        try{
            // Hacen falta validaciones de infraesctructura (además de la de domain)
            const { createAt, email, id, name } = req.body as { createAt: string, email: string, id: string, name: string }
            await ServiceContainer.user.create.run(id, name , email, new Date(createAt));
            return res.status(201).send();
        } catch (error) {
            return next(error)
        }
       
    }

    async edit(req: Request, res: Response, next: NextFunction) {
        try{
            // Hacen falta validaciones de infraesctructura (además de la de domain)
            const { userId } = req.params;

            const { email, name } = req.body as { email: string, id: string, name: string }
            await ServiceContainer.user.edit.run(userId, name , email);

            return res.status(204).send();
        } catch (error) {
            return next(error)
        }
    }


    async delete(req: Request, res: Response, next: NextFunction) {
        try{
            // Hacen falta validaciones de infraesctructura (además de la de domain)
            await ServiceContainer.user.delete.run(req.params.userId);

            return res.status(204).send();
        } catch (error) {
            return next(error)
        }
    }
}