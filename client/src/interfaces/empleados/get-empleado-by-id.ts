import type { DependenciaDTO } from '../dependencias/dependencia';
import type { HistorialTrasladoDTO } from '../historial-traslado/historial-traslado';

export interface EmpleadoDetailDTO {
	id: number;
	dni: number;
	legajo: number;
	nombre: string;
	apellido: string;
	dependencia: DependenciaDTO;
	created_at: string;
	updated_at: string;
	deleted_at: string | null;
	historialTraslados: HistorialTrasladoDTO[];
}
