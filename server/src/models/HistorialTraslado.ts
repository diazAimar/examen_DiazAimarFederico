import {
	Collection,
	Entity,
	Filter,
	ManyToOne,
	OneToMany,
	PrimaryKey,
	Property,
} from '@mikro-orm/core';
import { Empleado } from './Empleado';
import { Dependencia } from './Dependencia';

@Entity({ tableName: 'historial_traslados' })
export class HistorialTraslado {
	@PrimaryKey()
	id!: number;

	/* Relaciones */
	@ManyToOne()
	empleado!: Empleado;

	@ManyToOne()
	dependencia_origen!: Dependencia;

	@ManyToOne()
	dependencia_destino!: Dependencia;

	/* created_at */
	@Property()
	created_at?: Date = new Date();
}
