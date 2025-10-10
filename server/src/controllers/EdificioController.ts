import { RequestContext } from '@mikro-orm/core';
import { Request, Response } from 'express';
import { sendResponse } from '../utils/sendResponse';
import { idParamSchema, IIdParamSchema } from '../schemas/shared.schema';
import { handleValidationErrors } from '../utils/handleValidationErrors';
import { Edificio } from '../models/Edificio';
import {
	createEdificioSchema,
	ICreateEdificioSchema,
	IUpdateEdificioSchema,
	updateEdificioSchema,
} from '../schemas/edificio.schema';

export class EdificioController {
	get = async (req: Request, res: Response) => {
		try {
			const em = RequestContext.getEntityManager()!;
			const edificios = await em.findAll(Edificio, {
				populate: ['dependencias' /* 'dependencias.empleados' */],
			});
			return sendResponse({ res: res, data: edificios });
		} catch (error) {
			return sendResponse({
				res: res,
				error: `Ocurrió un error inesperado al obtener la lista de edificios. Por favor, intente nuevamente. Error: ${error}`,
				status: 500,
			});
		}
	};

	getById = async (req: Request<IIdParamSchema, {}, {}>, res: Response) => {
		try {
			const em = RequestContext.getEntityManager()!;

			const { id } = req.params;

			const { error, value } = await idParamSchema.validate({
				id,
			});

			if (error) {
				return handleValidationErrors(res, error);
			}

			const edificio = await em.findOne(
				Edificio,
				{ id: req.params.id },
				{ populate: ['dependencias'] }
			);

			if (edificio === null) {
				return sendResponse({ res: res, error: 'edificio inexistente', status: 404 });
			}
			return sendResponse({ res: res, data: edificio });
		} catch (error) {
			return sendResponse({
				res: res,
				error: `Ocurrió un error inesperado al obtener la edificio. Por favor, intente nuevamente. Error: ${error}`,
				status: 500,
			});
		}
	};

	post = async (req: Request<{}, {}, ICreateEdificioSchema>, res: Response) => {
		try {
			const em = RequestContext.getEntityManager()!;

			const { nombre, calle, numero, piso } = req.body;

			const { error, value } = await createEdificioSchema.validate({
				nombre,
				calle,
				numero,
				piso,
			});

			if (error) {
				return handleValidationErrors(res, error);
			}

			const edificioByNombre = await em.findOne(Edificio, {
				nombre: value.nombre,
			});

			if (edificioByNombre !== null) {
				return sendResponse({
					res: res,
					error: 'Ya existe un edificio con ese nombre',
					status: 409,
				});
			}

			const edificioNuevo = await em.create(Edificio, {
				nombre: value.nombre,
				calle: value.calle,
				numero: value.numero,
				piso: value.piso,
			});

			await em.persistAndFlush(edificioNuevo);

			return sendResponse({ res: res, data: edificioNuevo });
		} catch (error) {
			return sendResponse({
				res: res,
				error: `Ocurrió un error inesperado al crear el edificio. Por favor, intente nuevamente. Error: ${error}`,
				status: 500,
			});
		}
	};

	patch = async (req: Request<{}, {}, IUpdateEdificioSchema>, res: Response) => {
		try {
			const em = RequestContext.getEntityManager()!;

			const { id, nombre, calle, numero, piso } = req.body;

			const { error, value } = await updateEdificioSchema.validate({
				id,
				nombre,
				calle,
				numero,
				piso,
			});

			if (error) {
				return handleValidationErrors(res, error);
			}

			const edificio = await em.findOne(Edificio, { id: value.id }, { populate: ['dependencias'] });

			if (edificio === null) {
				return sendResponse({ res: res, error: 'Edificio inexistente', status: 404 });
			}

			const edificioByNombre = await em.findOne(Edificio, {
				nombre: value.nombre,
				id: { $ne: value.id },
			});

			if (edificioByNombre !== null) {
				return sendResponse({
					res: res,
					error: 'Ya existe un edificio con ese nombre',
					status: 409,
				});
			}

			em.assign(edificio, {
				nombre: value.nombre ?? edificio.nombre,
				calle: value.calle ?? edificio.calle,
				numero: value.numero ?? edificio.numero,
				piso: value.piso ?? edificio.piso,
			});

			await em.flush();

			return sendResponse({ res: res, data: edificio });
		} catch (error) {
			return sendResponse({
				res: res,
				error: `Ocurrió un error inesperado al actualizar el edificio. Por favor, intente nuevamente. Error: ${error}`,
				status: 500,
			});
		}
	};

	delete = async (req: Request<IIdParamSchema, {}, {}>, res: Response) => {
		try {
			const em = RequestContext.getEntityManager()!;

			const { id } = req.params;

			const { error, value } = await idParamSchema.validate({
				id,
			});

			if (error) {
				return handleValidationErrors(res, error);
			}

			const edificio = await em.findOne(Edificio, { id: value.id });

			if (edificio === null) {
				return sendResponse({ res: res, error: 'Edificio inexistente', status: 404 });
			}

			edificio.deleted_at = new Date();

			await em.flush();

			return sendResponse({ res: res, data: 'Edificio eliminada con exito' });
		} catch (error) {
			return sendResponse({
				res: res,
				error: `Ocurrió un error inesperado al eliminar el edificio. Por favor, intente nuevamente. Error: ${error}`,
				status: 500,
			});
		}
	};

	reactivar = async (req: Request<IIdParamSchema, {}, {}>, res: Response) => {
		try {
			const em = RequestContext.getEntityManager()!;

			const { id } = req.params;

			const { error, value } = await idParamSchema.validate({
				id,
			});

			if (error) {
				return handleValidationErrors(res, error);
			}

			const edificio = await em.findOne(
				Edificio,
				{ id: value.id },
				{ filters: { softDelete: false } }
			);

			if (edificio === null) {
				return sendResponse({ res: res, error: 'Edificio inexistente', status: 404 });
			}

			edificio.deleted_at = null;

			await em.flush();

			return sendResponse({ res: res, data: 'Edificio reactivado con exito' });
		} catch (error) {
			return sendResponse({
				res: res,
				error: `Ocurrió un error inesperado. Por favor, intente nuevamente. Error: ${error}`,
				status: 500,
			});
		}
	};
}
