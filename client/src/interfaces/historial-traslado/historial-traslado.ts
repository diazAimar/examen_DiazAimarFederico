import type { DependenciaDTO } from '../dependencias/dependencia';
import type { EmpleadoDetailDTO } from '../empleados/get-empleado-by-id';
import type { EmpleadoListDTO } from '../empleados/get-empleados';

export interface HistorialTrasladoDTO {
	id: number;
	empleado: EmpleadoListDTO;
	dependencia_origen: DependenciaDTO;
	dependencia_destino: DependenciaDTO;
	created_at: string;
}
