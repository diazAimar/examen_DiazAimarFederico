import { Router } from 'express';
import { HistorialTrasladoController } from '../controllers/HistorialTrasladoController';

const historialTrasladoController = new HistorialTrasladoController();
const historialTrasladoRouter = Router();

historialTrasladoRouter.get('/', historialTrasladoController.get);

export default historialTrasladoRouter;
