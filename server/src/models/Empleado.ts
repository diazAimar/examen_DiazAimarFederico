import {
	Collection,
	Entity,
	Filter,
	ManyToOne,
	OneToMany,
	PrimaryKey,
	Property,
} from '@mikro-orm/core';
import { Dependencia } from './Dependencia';
import { HistorialTraslado } from './HistorialTraslado';

@Entity({ tableName: 'empleados' })
@Filter({
	name: 'softDelete',
	cond: { deleted_at: null },
	default: true,
})
export class Empleado {
	@PrimaryKey()
	id!: number;

	@Property({ unique: true })
	dni!: number;

	@Property({ unique: true })
	legajo!: number;

	@Property({})
	nombre!: string;

	@Property({})
	apellido!: string;

	/* Relaciones */
	@ManyToOne()
	dependencia?: Dependencia;

	@OneToMany(() => HistorialTraslado, (historial) => historial.empleado)
	historialTraslados = new Collection<HistorialTraslado>(this);

	/* created_at, updated_at, deleted_at */
	@Property()
	created_at?: Date = new Date();

	@Property({ onUpdate: () => new Date() })
	updated_at?: Date = new Date();

	@Property({ nullable: true })
	deleted_at?: Date | null;
}
