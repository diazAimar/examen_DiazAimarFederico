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
