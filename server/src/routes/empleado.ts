import { Router } from 'express';
import { EmpleadoController } from '../controllers/EmpleadoController';

const empleadoController = new EmpleadoController();
const empleadoRouter = Router();

empleadoRouter.get('/', empleadoController.get);
empleadoRouter.get('/:id', empleadoController.getById);
empleadoRouter.post('/', empleadoController.post);
empleadoRouter.patch('/', empleadoController.patch);
empleadoRouter.delete('/:id', empleadoController.delete);
empleadoRouter.patch('/reactivar/:id', empleadoController.reactivar);

export default empleadoRouter;
