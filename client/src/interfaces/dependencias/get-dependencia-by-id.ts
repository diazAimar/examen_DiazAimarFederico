import type { DependenciaDTO } from '../dependencias/dependencia';
import type { EdificioDTO } from '../edificios/edificio';
import type { EmpleadoDTO } from '../empleados/empleado';
import type { EmpleadoDetailDTO } from '../empleados/get-empleado-by-id';
import type { HistorialTrasladoDTO } from '../historial-traslado/historial-traslado';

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
