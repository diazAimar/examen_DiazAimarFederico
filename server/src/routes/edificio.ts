import { Router } from 'express';
import { DependenciaController } from '../controllers/DependenciaController';
import { EdificioController } from '../controllers/EdificioController';

const edificioController = new EdificioController();
const edificioRouter = Router();

edificioRouter.get('/', edificioController.get);
edificioRouter.get('/:id', edificioController.getById);
edificioRouter.post('/', edificioController.post);
edificioRouter.patch('/', edificioController.patch);
edificioRouter.delete('/:id', edificioController.delete);
edificioRouter.patch('/reactivar/:id', edificioController.reactivar);

export default edificioRouter;
