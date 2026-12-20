import express, { type Request, type Response } from 'express';

export const trainRouter = express.Router();

trainRouter.get('/', (req: Request, res: Response) => {
  res.send({
    data: [1, 2, 3]
  });
});

