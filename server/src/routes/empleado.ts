import { Router } from 'express';
import { EmpleadoController } from '../controllers/EmpleadoController';

const empleadoController = new EmpleadoController();
const empleadoRouter = Router();

empleadoRouter.get('/', empleadoController.get);
empleadoRouter.get('/por_dependencia/:dependenciaId', empleadoController.getByDependencia);
empleadoRouter.get('/por_edificio/:edificioId', empleadoController.getByEdificio);
empleadoRouter.get('/:id', empleadoController.getById);
empleadoRouter.post('/', empleadoController.post);
empleadoRouter.patch('/:id', empleadoController.patch);
empleadoRouter.patch('/:id/toggle', empleadoController.toggle);
empleadoRouter.patch('/:id/asociar_dependencia/', empleadoController.asociarDependencia);

export default empleadoRouter;
