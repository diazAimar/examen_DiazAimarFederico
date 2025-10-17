import type { EdificioDTO } from '../edificios/edificio';
import type { EmpleadoDTO } from '../empleados/empleado';

export interface DependenciaDetailDTO {
	id: number;
	nombre: string;
	numero_de_oficina: number;
	edificio: EdificioDTO;
	empleados: EmpleadoDTO[];
	created_at: string;
	updated_at: string;
	deleted_at: string | null;
}
