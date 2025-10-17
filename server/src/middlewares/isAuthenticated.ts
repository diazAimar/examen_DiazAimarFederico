import { Request, Response, NextFunction } from 'express';
import { sendResponse } from '../utils/sendResponse';

export const isAuthenticated = (req: Request, res: Response, next: NextFunction) => {
	if (req.session && req.session.userId) {
		return next();
	}

	return sendResponse({
		res: res,
		status: 401,
		error: 'No autenticado',
	});
};
