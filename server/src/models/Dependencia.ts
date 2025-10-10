import {
	Collection,
	Entity,
	Filter,
	ManyToOne,
	OneToMany,
	PrimaryKey,
	Property,
} from '@mikro-orm/core';
import { Edificio } from './Edificio';
import { Empleado } from './Empleado';
import { HistorialTraslado } from './HistorialTraslado';

@Entity({ tableName: 'dependencias' })
@Filter({
	name: 'softDelete',
	cond: { deleted_at: null },
	default: true,
})
export class Dependencia {
	@PrimaryKey()
	id!: number;

	@Property({ unique: true })
	nombre!: number;

	@Property({ unique: true })
	numero_de_oficina!: number;

	/* Relaciones */
	@ManyToOne({ nullable: true })
	edificio!: Edificio;

	@OneToMany(() => Empleado, (empleado) => empleado.dependencia, { nullable: true })
	empleados = new Collection<Empleado>(this);

	// Historial de empleados que se FUERON de esta dependencia
	@OneToMany(() => HistorialTraslado, (historial) => historial.dependencia_origen)
	trasladosSalientes = new Collection<HistorialTraslado>(this);

	// Historial de empleados que LLEGARON a esta dependencia
	@OneToMany(() => HistorialTraslado, (historial) => historial.dependencia_destino)
	trasladosEntrantes = new Collection<HistorialTraslado>(this);

	/* created_at, updated_at, deleted_at */
	@Property()
	created_at?: Date = new Date();

	@Property({ onUpdate: () => new Date() })
	updated_at?: Date = new Date();

	@Property({ nullable: true })
	deleted_at?: Date | null;
}
