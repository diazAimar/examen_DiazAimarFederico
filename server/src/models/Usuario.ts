import { Collection, Entity, ManyToMany, OneToMany, PrimaryKey, Property } from '@mikro-orm/core';

@Entity({ tableName: 'usuarios' })
export class Usuario {
	@PrimaryKey()
	id!: number;

	@Property({ unique: true })
	username!: string;

	@Property({ hidden: true })
	password!: string;

	@Property()
	createdAt?: Date = new Date();

	@Property({ onUpdate: () => new Date() })
	updatedAt?: Date = new Date();

	@Property({ type: 'datetime', nullable: true })
	deletedAt: Date | null = null;
}
