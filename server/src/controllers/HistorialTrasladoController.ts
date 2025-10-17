import { Request, Response } from 'express';
import { RequestContext } from '@mikro-orm/core';
import { HistorialTraslado } from '../models/HistorialTraslado';
import { sendResponse } from '../utils/sendResponse';

export class HistorialTrasladoController {
	get = async (req: Request, res: Response) => {
		try {
			const em = RequestContext.getEntityManager()!;
			const historialTraslados = await em.find(
				HistorialTraslado,
				{},
				{
					populate: ['empleado', 'dependencia_origen', 'dependencia_destino'],
					orderBy: { created_at: 'DESC' },
					filters: { softDelete: false },
				}
			);
			return sendResponse({ res: res, data: historialTraslados });
		} catch (error) {
			return sendResponse({
				res: res,
				error: `Ocurrió un error inesperado. Por favor, intente nuevamente. Error: ${error}`,
				status: 500,
			});
		}
	};
}
