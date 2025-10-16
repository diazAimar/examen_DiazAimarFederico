import { RequestContext } from '@mikro-orm/core';
import { MikroORM } from '@mikro-orm/sqlite';
import express from 'express';
import cors from 'cors';
import config from './mikro-orm.config';
import empleadoRouter from './routes/empleado';
import dependenciaRouter from './routes/dependencia';
import edificioRouter from './routes/edificio';
import historialTrasladoRouter from './routes/historial-traslado';

const bootstrap = async () => {
	const app = express();
	const port = 8000;

	app.use(express.json());
	app.use(express.urlencoded({ extended: true }));
	app.use(
		cors({
			origin: 'http://localhost:5173',
		})
	);

	const orm = await MikroORM.init(config);

	app.use((req, res, next) => {
		RequestContext.create(orm.em, next);
	});

	app.use('/api/empleados/', empleadoRouter);
	app.use('/api/dependencias/', dependenciaRouter);
	app.use('/api/edificios/', edificioRouter);
	app.use('/api/historial_traslados/', historialTrasladoRouter);

	app.listen(port, () => {
		console.log(`App levantada en puerto ${port}`);
	});
};

bootstrap().catch((error) => {
	console.log(error);
});
