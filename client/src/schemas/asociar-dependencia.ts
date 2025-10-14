import Joi from 'joi';

export interface IAsociarDependenciaSchema {
	id: number;
	dependencia_id: number | null;
}

export const asociarDependenciaSchema = Joi.object<IAsociarDependenciaSchema>({
	id: Joi.number().integer().positive().required().messages({
		'any.required': 'El ID del empleado es requerido',
		'number.base': 'El ID del empleado debe ser un número',
		'number.integer': 'El ID del empleado debe ser un número entero',
		'number.positive': 'El ID del empleado debe ser positivo',
	}),
	dependencia_id: Joi.number().integer().positive().allow(null).optional().messages({
		'number.base': 'El ID de la dependencia debe ser un número',
		'number.integer': 'El ID de la dependencia debe ser un número entero',
		'number.positive': 'El ID de la dependencia debe ser positivo',
	}),
});
