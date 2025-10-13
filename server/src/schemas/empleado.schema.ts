import Joi from 'joi';

export interface ICreateEmpleadoSchema {
	dni: number;
	legajo: number;
	nombre: string;
	apellido: string;
	dependencia_id: number;
}

export interface IUpdateEmpleadoSchema {
	id: number;
	dni?: number;
	legajo?: number;
	nombre?: string;
	apellido?: string;
	dependencia_id?: number;
}

export interface IAsociarDependenciaSchema {
	dependencia_id: number;
}

export const createEmpleadoSchema = Joi.object<ICreateEmpleadoSchema>({
	dni: Joi.number().min(100000).max(99999999).required().messages({
		'any.required': 'El DNI del empleado es requerido',
		'number.base': 'El DNI del empleado debe ser un numero entero positivo (sin puntos)',
		'number.empty': 'El DNI del empleado es requerido',
		'number.min': 'El DNI del empleado debe ser entre 100000 y 99999999',
		'number.max': 'El DNI del empleado debe ser entre 100000 y 99999999',
	}),
	legajo: Joi.number().min(1).max(99999).required().messages({
		'any.required': 'El legajo del empleado es requerido',
		'number.base': 'El legajo del empleado debe ser un numero entero positivo (sin puntos)',
		'number.empty': 'El legajo del empleado es requerido',
		'number.min': 'El legajo del empleado debe ser entre 1 y 99999',
		'number.max': 'El legajo del empleado debe ser entre 1 y 99999',
	}),
	nombre: Joi.string().required().messages({
		'any.required': 'El nombre del empleado es requerido',
		'string.empty': 'El nombre del empleado es requerido',
	}),
	apellido: Joi.string().required().messages({
		'any.required': 'El apellido del empleado es requerido',
		'string.empty': 'El apellido del empleado es requerido',
	}),
	dependencia_id: Joi.number().integer().positive().optional().messages({
		'number.base': 'El ID de la dependencia debe ser un número',
		'number.integer': 'El ID de la dependencia debe ser un número entero',
		'number.positive': 'El ID de la dependencia debe ser positivo',
	}),
});

export const updateEmpleadoSchema = Joi.object<IUpdateEmpleadoSchema>({
	id: Joi.number().required().messages({
		'number.base': 'El id del empleado debe ser un numero entero positivo (sin puntos)',
		'number.empty': 'El id del empleado es requerido',
	}),
	dni: Joi.number().min(100000).max(99999999).required().optional().messages({
		'number.base': 'El DNI del empleado debe ser un numero entero positivo (sin puntos)',
		'number.empty': 'El DNI del empleado es requerido',
		'number.min': 'El DNI del empleado debe ser entre 100000 y 99999999',
		'number.max': 'El DNI del empleado debe ser entre 100000 y 99999999',
	}),
	legajo: Joi.number().min(1).max(99999).required().optional().messages({
		'number.base': 'El legajo del empleado debe ser un numero entero positivo (sin puntos)',
		'number.empty': 'El legajo del empleado es requerido',
		'number.min': 'El legajo del empleado debe ser entre 1 y 99999',
		'number.max': 'El legajo del empleado debe ser entre 1 y 99999',
	}),
	nombre: Joi.string().required().optional().messages({
		'string.empty': 'El nombre del empleado es requerido',
	}),
	apellido: Joi.string().required().optional().messages({
		'string.empty': 'El apellido del empleado es requerido',
	}),
	dependencia_id: Joi.number().integer().positive().optional().messages({
		'number.base': 'El ID de la dependencia debe ser un número',
		'number.integer': 'El ID de la dependencia debe ser un número entero',
		'number.positive': 'El ID de la dependencia debe ser positivo',
	}),
});

export const asociarDependenciaSchema = Joi.object<IAsociarDependenciaSchema>({
	dependencia_id: Joi.number().required().messages({
		'number.base': 'El id de la dependencia debe ser un numero entero positivo',
		'number.empty': 'El id de la dependencia es requerido',
	}),
});
