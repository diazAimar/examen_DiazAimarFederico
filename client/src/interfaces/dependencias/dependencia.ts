import type { EdificioDTO } from '../edificios/edificio';

export interface DependenciaDTO {
	id: number;
	nombre: string;
	numero_de_oficina: number;
	edificio: EdificioDTO | null;
	created_at: string | null;
	updated_at: string | null;
	deleted_at: string | null;
}
