import type { EdificioDTO } from '../edificios/edificio';
import type { EmpleadoDTO } from '../empleados/empleado';

export interface DependenciaDTO {
	id: number;
	nombre: string;
	numero_de_oficina: number;
	edificio: EdificioDTO | null;
	empleados: EmpleadoDTO[] | null;
	created_at: string | null;
	updated_at: string | null;
	deleted_at: string | null;
}
