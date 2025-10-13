export interface EmpleadoListDependenciaDTO {
	id: number;
	nombre: string;
}

export interface EmpleadoListDTO {
	id: number;
	dni: number;
	legajo: number;
	nombre: string;
	apellido: string;
	dependencia: EmpleadoListDependenciaDTO | null;
	created_at: string;
	deleted_at: string | null;
}
