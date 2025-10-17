import type { DependenciaDTO } from '../dependencias/dependencia';
import type { EmpleadoListDTO } from '../empleados/get-empleados';

export interface HistorialTrasladoDTO {
	id: number;
	empleado: EmpleadoListDTO;
	dependencia_origen: DependenciaDTO;
	dependencia_destino: DependenciaDTO;
	created_at: string;
}
