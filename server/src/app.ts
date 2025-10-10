import { RequestContext } from '@mikro-orm/core';
import { MikroORM } from '@mikro-orm/sqlite';
import express from 'express';
import config from './mikro-orm.config';
import empleadoRouter from './routes/empleado';

const bootstrap = async () => {
	const app = express();
	const port = 8000;

	app.use(express.json());
	app.use(express.urlencoded({ extended: true }));

	const orm = await MikroORM.init(config);

	app.use((req, res, next) => {
		RequestContext.create(orm.em, next);
	});

	app.use('/api/empleados/', empleadoRouter);

	app.listen(port, () => {
		console.log('App levantada en puerto 8000');
	});
};

bootstrap().catch((error) => {
	console.log(error);
});
