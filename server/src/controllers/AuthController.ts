import { Request, Response, NextFunction } from 'express';
import { sendResponse } from '../utils/sendResponse';
import bcrypt from 'bcrypt';
import { RequestContext } from '@mikro-orm/core';
import { Usuario } from '../models/Usuario';
import { ISignInSchema, signInSchema } from '../schemas/auth.schema';
import { handleValidationErrors } from '../utils/handleValidationErrors';

export class AuthController {
	signIn = async (req: Request<{}, {}, ISignInSchema>, res: Response) => {
		const em = RequestContext.getEntityManager()!;
		try {
			const { username, password } = req.body;

			const { error, value } = await signInSchema.validate(
				{ username, password },
				{ abortEarly: false }
			);

			if (error) {
				return handleValidationErrors(res, error);
			}

			const user = await em.findOne(Usuario, { username: value.username });

			if (!user || !(await bcrypt.compare(value.password, user.password))) {
				return sendResponse({ res: res, error: 'Credenciales inválidas', status: 401 });
			}

			if (req.session) {
				req.session.userId = user.id;
				req.session.isLoggedIn = true;

				return sendResponse({ res: res, data: user });
			} else {
				throw new Error('No hay sesión disponible');
			}
		} catch (error) {
			return sendResponse({
				res: res,
				error: `Ocurrió un error. Por favor, intente nuevamente. (${error})`,
				status: 500,
			});
		}
	};

	user = async (req: Request, res: Response) => {
		const em = RequestContext.getEntityManager()!;

		try {
			if (req.session && req.session.userId) {
				const user = await em.findOne(Usuario, { id: req.session.userId });

				if (!user) {
					return sendResponse({ res, error: 'Usuario no encontrado', status: 401 });
				}

				return sendResponse({ res, data: user });
			} else {
				throw new Error('No hay una sesión disponible');
			}
		} catch (error) {
			return sendResponse({
				res: res,
				error: `Ocurrio un error. Por favor, intente nuevamente. (${error})`,
				status: 500,
			});
		}
	};

	signOut = async (req: Request, res: Response) => {
		try {
			if (req.session && req.session.userId) {
				req.session = null;
				return sendResponse({ res: res, data: 'Sesión cerrada correctamente' });
			} else {
				throw new Error('No hay una sesión disponible');
			}
		} catch (error) {
			return sendResponse({
				res: res,
				error: `Ocurrio un error. Por favor, intente nuevamente. (${error})`,
				status: 500,
			});
		}
	};
}
