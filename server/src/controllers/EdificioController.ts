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
				filters: { softDelete: false },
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
				{
					populate: ['dependencias.empleados'],
					filters: { softDelete: false },
				}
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
					validationErrors: [{ key: 'nombre', message: 'Ya existe un edificio con ese nombre' }],
					status: 422,
				});
			}

			const edificioNuevo = await em.create(Edificio, {
				nombre: value.nombre,
				calle: value.calle,
				numero: value.numero,
				piso: value.piso,
			});

			await em.persistAndFlush(edificioNuevo);

			const edificioFormateado = await em.findOne(
				Edificio,
				{ id: edificioNuevo.id },
				{
					fields: ['*'],
					filters: { softDelete: false },
				}
			);

			return sendResponse({ res: res, data: edificioFormateado });
		} catch (error) {
			return sendResponse({
				res: res,
				error: `Ocurrió un error inesperado al crear el edificio. Por favor, intente nuevamente. Error: ${error}`,
				status: 500,
			});
		}
	};

	patch = async (req: Request<IIdParamSchema, {}, IUpdateEdificioSchema>, res: Response) => {
		try {
			const em = RequestContext.getEntityManager()!;

			const { nombre, calle, numero, piso } = req.body;

			const { id } = req.params;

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
					validationErrors: [{ key: 'nombre', message: 'Ya existe un edificio con ese nombre' }],
					status: 422,
				});
			}

			em.assign(edificio, {
				nombre: value.nombre ?? edificio.nombre,
				calle: value.calle ?? edificio.calle,
				numero: value.numero ?? edificio.numero,
				piso: value.piso ?? edificio.piso,
			});

			await em.flush();

			const edificioFormateado = await em.findOne(
				Edificio,
				{ id: id },
				{
					fields: ['*'],
					filters: { softDelete: false },
				}
			);

			return sendResponse({ res: res, data: edificioFormateado });
		} catch (error) {
			return sendResponse({
				res: res,
				error: `Ocurrió un error inesperado al actualizar el edificio. Por favor, intente nuevamente. Error: ${error}`,
				status: 500,
			});
		}
	};

	toggle = async (req: Request<IIdParamSchema, {}, {}>, res: Response) => {
		try {
			const em = RequestContext.getEntityManager()!;
			const { id } = req.params;

			const { error, value } = await idParamSchema.validate({ id });
			if (error) return handleValidationErrors(res, error);

			const edificio = await em.findOne(
				Edificio,
				{ id: value.id },
				{ filters: { softDelete: false } }
			);

			if (!edificio) {
				return sendResponse({
					res,
					error: 'Edificio inexistente',
					status: 404,
				});
			}

			if (edificio.deleted_at) {
				edificio.deleted_at = null;
			} else {
				edificio.deleted_at = new Date();
			}

			await em.flush();

			const edificioFormateado = await em.findOne(
				Edificio,
				{ id: id },
				{
					fields: ['*'],
					filters: { softDelete: false },
				}
			);

			return sendResponse({ res: res, data: edificioFormateado });
		} catch (error) {
			return sendResponse({
				res,
				error: `Ocurrió un error inesperado. Por favor, intente nuevamente. Error: ${error}`,
				status: 500,
			});
		}
	};
}
