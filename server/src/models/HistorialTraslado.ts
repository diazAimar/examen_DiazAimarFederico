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

	@ManyToOne({ nullable: true })
	dependencia_origen: Dependencia | null;

	@ManyToOne({ nullable: true })
	dependencia_destino: Dependencia | null;

	/* created_at */
	@Property()
	created_at?: Date = new Date();
}
