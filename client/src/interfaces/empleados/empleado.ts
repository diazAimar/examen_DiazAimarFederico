export interface EmpleadoDTO {
	id: number;
	dni: number;
	legajo: number;
	nombre: string;
	apellido: string;
	dependencia: number;
	created_at: string | null;
	updated_at: string | null;
	deleted_at: string | null;
}
