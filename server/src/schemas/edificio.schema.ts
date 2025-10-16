import Joi from 'joi';

export interface ICreateEdificioSchema {
	nombre: string;
	calle: string;
	numero: number;
	piso: string;
}

export interface IUpdateEdificioSchema {
	id: number;
	nombre?: string;
	calle?: string;
	numero?: number;
	piso?: string;
}

export const createEdificioSchema = Joi.object<ICreateEdificioSchema>({
	nombre: Joi.string().required().messages({
		'any.required': 'El nombre del edificio es requerido',
		'string.empty': 'El nombre del edificio es requerido',
	}),
	calle: Joi.string().required().messages({
		'any.required': 'La calle del edificio es requerida',
		'string.empty': 'La calle del edificio es requerida',
	}),
	numero: Joi.number().required().integer().positive().messages({
		'any.required': 'El número de calle del edificio es requerido',
		'number.base': 'El número de calle del edificio debe ser un número',
		'number.integer': 'El número de calle del edificio debe ser un número entero',
		'number.positive': 'El número de calle del edificio debe ser positivo',
	}),
	piso: Joi.string().required().messages({
		'any.required': 'El piso del edificio es requerido',
		'string.empty': 'El piso del edificio es requerido',
	}),
});

export const updateEdificioSchema = Joi.object<IUpdateEdificioSchema>({
	id: Joi.number().required().messages({
		'number.base': 'El id del edificio debe ser un numero entero positivo',
		'number.empty': 'El id del edificio es requerido',
	}),
	nombre: Joi.string().optional().messages({
		'string.empty': 'El nombre del edificio es requerido',
	}),
	calle: Joi.string().optional().messages({
		'string.empty': 'La calle del edificio es requerido',
		'string.min': 'La calle del edificio debe ser al menos 1',
		'string.max': 'La calle del edificio debe ser al menos 1',
	}),
	numero: Joi.number().min(1).optional().messages({
		'number.base': 'El número de la calle debe ser un numero entero positivo',
		'number.empty': 'El número de la calle es requerido',
		'number.min': 'El número de la calle debe ser al menos 1',
		'number.max': 'El número de la calle debe ser al menos 1',
	}),
	piso: Joi.string().optional().messages({
		'string.empty': 'El piso del edificio es requerido',
	}),
});
