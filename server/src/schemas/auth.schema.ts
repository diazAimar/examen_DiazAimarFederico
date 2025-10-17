import Joi from 'joi';

export interface ISignInSchema {
	username: string;
	password: string;
}

export const signInSchema = Joi.object<ISignInSchema>({
	username: Joi.string().required().messages({
		'any.required': 'El nombre de usuario es requerido.',
		'string.empty': 'El nombre de usuario es requerido.',
	}),
	password: Joi.string().min(8).required().messages({
		'any.required': 'El nombre de usuario es requerido.',
		'string.empty': 'La contraseña es requerida.',
		'string.min': 'La contraseña debe tener minimo 8 caracteres',
	}),
});
