import Joi from 'joi';

export interface IIdParamSchema {
	id: number;
}

export const idParamSchema = Joi.object<IIdParamSchema>({
	id: Joi.number().integer().positive().required().messages({
		'number.base': 'El ID del empleado debe ser un numero entero positivo',
		'number.empty': 'El ID del empleado es requerido',
		'number.integer': 'El ID del empleado debe ser un numero entero positivo',
		'number.positive': 'El ID del empleado debe ser un numero entero positivo',
	}),
});

export interface IIdDependenciaParamSchema {
	dependenciaId: number;
}

export const idDependenciaParamSchema = Joi.object<IIdDependenciaParamSchema>({
	dependenciaId: Joi.number().integer().positive().required().messages({
		'number.base': 'El ID de la dependencia debe ser un numero entero positivo',
		'number.empty': 'El ID de la dependencia es requerido',
		'number.integer': 'El ID de la dependencia debe ser un numero entero positivo',
		'number.positive': 'El ID de la dependencia debe ser un numero entero positivo',
	}),
});

export interface IIdEdificioParamSchema {
	edificioId: number;
}

export const idEdificioParamSchema = Joi.object<IIdEdificioParamSchema>({
	edificioId: Joi.number().integer().positive().required().messages({
		'number.base': 'El ID del edificio debe ser un numero entero positivo',
		'number.empty': 'El ID del edificio es requerido',
		'number.integer': 'El ID del edificio debe ser un numero entero positivo',
		'number.positive': 'El ID del edificio debe ser un numero entero positivo',
	}),
});
