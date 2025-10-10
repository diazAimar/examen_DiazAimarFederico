import { Entity, Filter, ManyToOne, PrimaryKey, Property } from '@mikro-orm/core';
import { Dependencia } from './Dependencia';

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

	/* created_at, updated_at, deleted_at */
	@Property()
	created_at?: Date = new Date();

	@Property({ onUpdate: () => new Date() })
	updated_at?: Date = new Date();

	@Property({ nullable: true })
	deleted_at?: Date | null;
}
