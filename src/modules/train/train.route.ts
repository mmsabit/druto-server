import express from 'express';
import trainController from './train.controller.ts';


export const trainRouter = express.Router();

trainRouter.get('/', trainController.getAllTrains);

