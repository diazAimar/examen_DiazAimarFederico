import type { DependenciaDTO } from '../dependencias/dependencia';
import type { EmpleadoDetailDTO } from '../empleados/get-empleado-by-id';

export interface HistorialTrasladoDTO {
	id: number;
	empleado: EmpleadoDetailDTO | number;
	dependencia_origen: DependenciaDTO;
	dependencia_destino: DependenciaDTO;
	created_at: string;
}
