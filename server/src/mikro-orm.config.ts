import { Options } from '@mikro-orm/core';
import { SqliteDriver } from '@mikro-orm/sqlite';
import { TsMorphMetadataProvider } from '@mikro-orm/reflection';
import { Empleado } from './models/Empleado';
import { Edificio } from './models/Edificio';
import { Dependencia } from './models/Dependencia';
import { HistorialTraslado } from './models/HistorialTraslado';

const config: Options<SqliteDriver> = {
	dbName: 'examen.sqlite',
	driver: SqliteDriver,
	entities: [Empleado, Edificio, Dependencia, HistorialTraslado],
	metadataProvider: TsMorphMetadataProvider,
	migrations: {
		path: './src/migrations',
		pathTs: './src/migrations',
	},
	// debug: true,
};

export default config;
