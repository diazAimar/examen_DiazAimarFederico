import Joi from 'joi';

export interface ICreateDependenciaSchema {
	nombre: string;
	numero_de_oficina: number;
	edificio_id: number | undefined;
}

export interface IUpdateDependenciaSchema {
	id: number;
	nombre?: string;
	numero_de_oficina?: number;
}

export const createDependenciaSchema = Joi.object<ICreateDependenciaSchema>({
	nombre: Joi.string().required().messages({
		'any.required': 'El nombre de la dependencia es requerido',
		'string.empty': 'El nombre de la dependencia es requerido',
	}),
	numero_de_oficina: Joi.number().min(1).required().messages({
		'any.required': 'El número de oficina de la dependencia es requerido',
		'number.base': 'El número de oficina de la dependencia debe ser un numero entero positivo',
		'number.empty': 'El número de oficina de la dependencia es requerido',
		'number.min': 'El número de oficina de la dependencia debe ser al menos 1',
	}),
	edificio_id: Joi.number().integer().positive().optional().messages({
		'number.base': 'El ID del edificio debe ser un número',
		'number.integer': 'El ID del edificio debe ser un número entero',
		'number.positive': 'El ID del edificio debe ser positivo',
	}),
});

export const updateDependenciaSchema = Joi.object<IUpdateDependenciaSchema>({
	id: Joi.number().required().messages({
		'number.base': 'El id del empleado debe ser un numero entero positivo',
		'number.empty': 'El id del empleado es requerido',
	}),
	nombre: Joi.string().optional().messages({
		'string.empty': 'El nombre del empleado es requerido',
	}),
	numero_de_oficina: Joi.number().min(1).optional().messages({
		'number.base': 'El número de oficina de la dependencia debe ser un numero entero positivo',
		'number.empty': 'El número de oficina de la dependencia es requerido',
		'number.min': 'El número de oficina de la dependencia debe ser al menos 1',
		'number.max': 'El número de oficina de la dependencia debe ser al menos 1',
	}),
});
export interface IAsociarEdificioSchema {
	id: number;
	edificio_id: number | null;
}

export const asociarEdificioSchema = Joi.object<IAsociarEdificioSchema>({
	id: Joi.number().integer().positive().required().messages({
		'any.required': 'El ID de la dependencia es requerido',
		'number.base': 'El ID de la dependencia debe ser un número',
		'number.integer': 'El ID de la dependencia debe ser un número entero',
		'number.positive': 'El ID de la dependencia debe ser positivo',
	}),
	edificio_id: Joi.number().integer().positive().allow(null).optional().messages({
		'number.base': 'El ID del edificio debe ser un número',
		'number.integer': 'El ID del edificio debe ser un número entero',
		'number.positive': 'El ID del edificio debe ser positivo',
	}),
});
