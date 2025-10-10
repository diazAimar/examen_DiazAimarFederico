import { Router } from 'express';
import { DependenciaController } from '../controllers/DependenciaController';

const dependenciaController = new DependenciaController();
const dependenciaRouter = Router();

dependenciaRouter.get('/', dependenciaController.get);
dependenciaRouter.get('/:id', dependenciaController.getById);
dependenciaRouter.post('/', dependenciaController.post);
dependenciaRouter.patch('/', dependenciaController.patch);
dependenciaRouter.delete('/:id', dependenciaController.delete);
dependenciaRouter.patch('/reactivar/:id', dependenciaController.reactivar);
dependenciaRouter.patch('/:id/asociar_edificio/', dependenciaController.asociarEdificio);

export default dependenciaRouter;
