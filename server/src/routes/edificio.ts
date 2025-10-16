import { Router } from 'express';
import { DependenciaController } from '../controllers/DependenciaController';
import { EdificioController } from '../controllers/EdificioController';

const edificioController = new EdificioController();
const edificioRouter = Router();

edificioRouter.get('/', edificioController.get);
edificioRouter.get('/:id', edificioController.getById);
edificioRouter.post('/', edificioController.post);
edificioRouter.patch('/:id', edificioController.patch);
edificioRouter.patch('/:id/toggle', edificioController.toggle);

export default edificioRouter;
