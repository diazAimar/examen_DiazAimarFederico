import { RequestContext } from '@mikro-orm/core';
import { MikroORM } from '@mikro-orm/sqlite';
import express from 'express';
import config from './mikro-orm.config';

const app = express();
const port = 8000;

const bootstrap = async () => {
	const app = express();
	app.use(express.json());
	app.use(express.urlencoded({ extended: true }));

	const orm = await MikroORM.init(config);

	app.use((req, res, next) => {
		RequestContext.create(orm.em, next);
	});

	app.listen(port, () => {
		console.log('App levantada en puerto 8000');
	});
};

bootstrap().catch((error) => {
	console.log(error);
});
