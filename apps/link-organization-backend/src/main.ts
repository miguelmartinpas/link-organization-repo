import express, { NextFunction, Request, Response } from 'express';
import { ExpressUserRouter } from './modules/User/infrastructure/Controller/ExpressUserRouter';

const host = process.env.HOST ?? 'localhost';
const port = process.env.PORT ? Number(process.env.PORT) : 4800;

const apiPrefix = 'api'
const app = express();

// para que acepte json
app.use(express.json());

app.use(`/${apiPrefix}`, ExpressUserRouter);

// midleware para manejar errores
app.use((err: unknown, req: Request, res: Response, next: NextFunction) => {
  // se ejecutara en casod e que la app tenga un error (next sea llamado)
  if (err instanceof Error) {
    console.log(err.stack);  
    return res.status(500).send(err.message);
  }
  console.log(err);
  return res.status(500).send('Something broken!');
})

app.listen(port, host, () => {
  console.log(`[ ready ] http://${host}:${port}`);
});
