export interface DependenciaListEdificioDTO {
	id: number;
	nombre: string;
}

export interface DependenciaListDTO {
	id: number;
	nombre: string;
	numero_de_oficina: number;
	edificio: DependenciaListEdificioDTO | null;
	created_at: string;
	deleted_at: string | null;
}
