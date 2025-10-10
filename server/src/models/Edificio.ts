import { Collection, Entity, Filter, OneToMany, PrimaryKey, Property } from '@mikro-orm/core';
import { Dependencia } from './Dependencia';

@Entity({ tableName: 'edificios' })
@Filter({
	name: 'softDelete',
	cond: { deleted_at: null },
	default: true,
})
export class Edificio {
	@PrimaryKey()
	id!: number;

	@Property({ unique: true })
	nombre!: string;

	@Property()
	calle!: string;

	@Property()
	numero!: number;

	@Property()
	piso!: string;

	/* Relaciones */
	@OneToMany(() => Dependencia, (dependencia) => dependencia.edificio)
	dependencias = new Collection<Dependencia>(this);

	/* created_at, updated_at, deleted_at */
	@Property()
	created_at?: Date = new Date();

	@Property({ onUpdate: () => new Date() })
	updated_at?: Date = new Date();

	@Property({ nullable: true })
	deleted_at?: Date | null;
}
