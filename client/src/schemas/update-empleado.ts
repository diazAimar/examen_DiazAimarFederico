import Joi from 'joi';

export interface IUpdateEmpleadoSchema {
	id: number;
	dni?: number;
	legajo?: number;
	nombre?: string;
	apellido?: string;
}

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
});
