import { RequestContext } from '@mikro-orm/core';
import { Request, Response } from 'express';
import { Dependencia } from '../models/Dependencia';
import { sendResponse } from '../utils/sendResponse';
import { idParamSchema, IIdParamSchema } from '../schemas/shared.schema';
import { handleValidationErrors } from '../utils/handleValidationErrors';
import {
	asociarDependenciaSchema,
	createDependenciaSchema,
	IAsociarEdificioSchema,
	ICreateDependenciaSchema,
	IUpdateDependenciaSchema,
	updateDependenciaSchema,
} from '../schemas/dependencia.schema';
import { Edificio } from '../models/Edificio';

export class DependenciaController {
	get = async (req: Request, res: Response) => {
		try {
			const em = RequestContext.getEntityManager()!;
			const dependencias = await em.find(
				Dependencia,
				{},
				{
					fields: ['nombre', 'numero_de_oficina', 'edificio.nombre', 'created_at', 'deleted_at'],
					filters: { softDelete: false },
					orderBy: { created_at: 'DESC' },
				}
			);
			return sendResponse({ res: res, data: dependencias });
		} catch (error) {
			return sendResponse({
				res: res,
				error: `Ocurrió un error inesperado al obtener la lista de dependencias. Por favor, intente nuevamente. Error: ${error}`,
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

			const dependencia = await em.findOne(
				Dependencia,
				{ id: value.id },
				{ populate: ['edificio', 'empleados'], filters: { softDelete: false } }
			);

			if (dependencia === null) {
				return sendResponse({ res: res, error: 'Dependencia inexistente', status: 404 });
			}
			return sendResponse({ res: res, data: dependencia });
		} catch (error) {
			return sendResponse({
				res: res,
				error: `Ocurrió un error inesperado al obtener la dependencia. Por favor, intente nuevamente. Error: ${error}`,
				status: 500,
			});
		}
	};

	post = async (req: Request<{}, {}, ICreateDependenciaSchema>, res: Response) => {
		try {
			const em = RequestContext.getEntityManager()!;

			const { nombre, numero_de_oficina, edificio_id } = req.body;

			const { error, value } = await createDependenciaSchema.validate({
				nombre,
				numero_de_oficina,
				edificio_id,
			});

			if (error) {
				return handleValidationErrors(res, error);
			}

			const dependenciaByNombre = await em.findOne(
				Dependencia,
				{ nombre },
				{ filters: { softDelete: false } }
			);

			if (dependenciaByNombre !== null) {
				return sendResponse({
					res: res,
					validationErrors: [
						{ key: 'nombre', message: 'Ya existe una dependencia con ese nombre' },
					],
					status: 422,
				});
			}

			const dependenciaByNumDeOficina = await em.findOne(
				Dependencia,
				{ numero_de_oficina },
				{ filters: { softDelete: false } }
			);

			if (dependenciaByNumDeOficina) {
				return sendResponse({
					res: res,
					validationErrors: [
						{
							key: 'numero_de_oficina',
							message: 'Ya existe una dependencia con ese número de oficina',
						},
					],
					status: 422,
				});
			}

			const edificio = await em.findOne(Edificio, { id: value.edificio_id });

			if (value.edificio_id && edificio === null) {
				return sendResponse({
					res: res,
					validationErrors: [
						{
							key: 'edificio_id',
							message: 'No existe el edificio seleccionado',
						},
					],
					status: 422,
				});
			}

			const dependenciaNueva = await em.create(Dependencia, {
				nombre: value.nombre,
				numero_de_oficina: value.numero_de_oficina,
				edificio: edificio,
			});

			await em.persistAndFlush(dependenciaNueva);

			const dependenciaFormateada = await em.findOne(
				Dependencia,
				{ id: dependenciaNueva.id },
				{
					fields: ['nombre', 'numero_de_oficina', 'edificio.nombre', 'created_at', 'deleted_at'],
					filters: { softDelete: false },
				}
			);

			return sendResponse({ res: res, data: dependenciaFormateada });
		} catch (error) {
			return sendResponse({
				res: res,
				error: `Ocurrió un error inesperado al crear la dependencia. Por favor, intente nuevamente. Error: ${error}`,
				status: 500,
			});
		}
	};

	patch = async (req: Request<IIdParamSchema, {}, IUpdateDependenciaSchema>, res: Response) => {
		try {
			const em = RequestContext.getEntityManager()!;

			const { nombre, numero_de_oficina } = req.body;

			const { id } = req.params;

			const { error, value } = await updateDependenciaSchema.validate({
				id,
				nombre,
				numero_de_oficina,
			});

			if (error) {
				return handleValidationErrors(res, error);
			}

			const dependencia = await em.findOne(
				Dependencia,
				{ id: value.id },
				{ populate: ['edificio', 'empleados', 'trasladosEntrantes', 'trasladosSalientes'] }
			);

			if (dependencia === null) {
				return sendResponse({ res: res, error: 'Dependencia inexistente', status: 404 });
			}

			const dependenciaByNombre = await em.findOne(
				Dependencia,
				{ nombre: value.nombre, id: { $ne: value.id } },
				{ filters: { softDelete: false } }
			);

			if (dependenciaByNombre !== null) {
				return sendResponse({
					res: res,
					validationErrors: [
						{ key: 'nombre', message: 'Ya existe una dependencia con ese nombre' },
					],
					status: 422,
				});
			}

			const dependenciaByNumDeOficina = await em.findOne(
				Dependencia,
				{ numero_de_oficina: value.numero_de_oficina, id: { $ne: value.id } },
				{ filters: { softDelete: false } }
			);

			if (dependenciaByNumDeOficina !== null) {
				return sendResponse({
					res: res,
					validationErrors: [
						{
							key: 'numero_de_oficina',
							message: 'Ya existe una dependencia con ese número de oficina',
						},
					],
					status: 422,
				});
			}

			em.assign(dependencia, {
				nombre: value.nombre ?? dependencia.nombre,
				numero_de_oficina: value.numero_de_oficina ?? dependencia.numero_de_oficina,
			});

			await em.flush();

			const dependenciaFormateada = await em.findOne(
				Dependencia,
				{ id: value.id },
				{
					fields: ['nombre', 'numero_de_oficina', 'edificio.nombre', 'created_at', 'deleted_at'],
					filters: { softDelete: false },
				}
			);

			return sendResponse({ res: res, data: dependenciaFormateada });
		} catch (error) {
			return sendResponse({
				res: res,
				error: `Ocurrió un error inesperado al actualizar la dependencia. Por favor, intente nuevamente. Error: ${error}`,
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

			const dependencia = await em.findOne(
				Dependencia,
				{ id: value.id },
				{ filters: { softDelete: false } }
			);

			if (!dependencia) {
				return sendResponse({
					res,
					error: 'Dependencia inexistente',
					status: 404,
				});
			}

			if (dependencia.deleted_at) {
				dependencia.deleted_at = null;
			} else {
				dependencia.deleted_at = new Date();
			}

			await em.flush();

			const dependenciaFormateada = await em.findOne(
				Dependencia,
				{ id: value.id },
				{
					fields: ['nombre', 'numero_de_oficina', 'edificio.nombre', 'created_at', 'deleted_at'],
					filters: { softDelete: false },
				}
			);

			return sendResponse({
				res,
				data: dependenciaFormateada,
			});
		} catch (error) {
			return sendResponse({
				res,
				error: `Ocurrió un error inesperado. Por favor, intente nuevamente. Error: ${error}`,
				status: 500,
			});
		}
	};

	asociarEdificio = async (
		req: Request<IIdParamSchema, {}, IAsociarEdificioSchema>,
		res: Response
	) => {
		try {
			const em = RequestContext.getEntityManager()!;

			const { id } = req.params;

			const { edificio_id } = req.body;

			const { error, value } = await asociarDependenciaSchema.validate({
				id,
				edificio_id,
			});

			if (error) {
				return handleValidationErrors(res, error);
			}

			const dependencia = await em.findOne(
				Dependencia,
				{ id },
				{ populate: ['edificio'], filters: { softDelete: false } }
			);

			if (dependencia === null) {
				return sendResponse({ res: res, error: 'Dependencia inexistente', status: 404 });
			}

			if (value.edificio_id === null) {
				em.assign(dependencia, { edificio: null });
				await em.flush();

				const dependenciaFormateada = await em.findOne(
					Dependencia,
					{ id: value.id },
					{
						fields: ['nombre', 'numero_de_oficina', 'edificio.nombre', 'created_at', 'deleted_at'],
						filters: { softDelete: false },
						populate: ['edificio'],
						refresh: true,
					}
				);
				return sendResponse({ res: res, data: dependenciaFormateada });
			}
			const edificio = await em.findOne(Edificio, { id: value.edificio_id });

			if (edificio === null) {
				return sendResponse({
					res: res,
					error: 'No existe el edificio seleccionado o se encuentra dado de baja',
					status: 404,
				});
			}

			em.assign(dependencia, {
				edificio: edificio,
			});

			await em.flush();

			const dependenciaFormateada = await em.findOne(
				Dependencia,
				{ id: value.id },
				{
					fields: ['nombre', 'numero_de_oficina', 'edificio.nombre', 'created_at', 'deleted_at'],
					filters: { softDelete: false },
				}
			);

			return sendResponse({ res: res, data: dependenciaFormateada });
		} catch (error) {
			return sendResponse({
				res: res,
				error: `Ocurrió un error inesperado al asociar la dependencia al edificio. Por favor, intente nuevamente. Error: ${error}`,
				status: 500,
			});
		}
	};
}
