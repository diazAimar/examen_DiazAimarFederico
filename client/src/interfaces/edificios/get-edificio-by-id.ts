import type { DependenciaDTO } from '../dependencias/dependencia';

export interface EdificioDetailDTO {
	id: number;
	nombre: string;
	calle: string;
	numero: number;
	piso: number;
	dependencias: DependenciaDTO[];
	created_at: string;
	updated_at: string;
	deleted_at: string | null;
}
