import { Router } from 'express';
import { DependenciaController } from '../controllers/DependenciaController';

const dependenciaController = new DependenciaController();
const dependenciaRouter = Router();

dependenciaRouter.get('/', dependenciaController.get);
dependenciaRouter.get('/:id', dependenciaController.getById);
dependenciaRouter.post('/', dependenciaController.post);
dependenciaRouter.patch('/:id', dependenciaController.patch);
dependenciaRouter.patch('/:id/asociar_edificio/', dependenciaController.asociarEdificio);
dependenciaRouter.patch('/:id/toggle/', dependenciaController.toggle);

export default dependenciaRouter;
