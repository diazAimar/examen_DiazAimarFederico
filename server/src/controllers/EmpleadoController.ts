import { RequestContext } from '@mikro-orm/core';
import { Request, response, Response } from 'express';
import { Empleado } from '../models/Empleado';
import { sendResponse } from '../utils/sendResponse';
import {
	asociarDependenciaSchema,
	createEmpleadoSchema,
	IAsociarDependenciaSchema,
	ICreateEmpleadoSchema,
	IUpdateEmpleadoSchema,
	updateEmpleadoSchema,
} from '../schemas/empleado.schema';
import { handleValidationErrors } from '../utils/handleValidationErrors';
import { Dependencia } from '../models/Dependencia';
import {
	idDependenciaParamSchema,
	idEdificioParamSchema,
	idParamSchema,
	IIdDependenciaParamSchema,
	IIdEdificioParamSchema,
	IIdParamSchema,
} from '../schemas/shared.schema';
import { HistorialTraslado } from '../models/HistorialTraslado';
import { Edificio } from '../models/Edificio';

export class EmpleadoController {
	get = async (req: Request, res: Response) => {
		try {
			const em = RequestContext.getEntityManager()!;
			const empleados = await em.find(
				Empleado,
				{},
				{
					fields: [
						'nombre',
						'apellido',
						'dni',
						'legajo',
						'created_at',
						'deleted_at',
						'dependencia.nombre',
					],
					filters: { softDelete: false },
				}
			);
			return sendResponse({ res: res, data: empleados });
		} catch (error) {
			return sendResponse({
				res: res,
				error: `Ocurrió un error inesperado. Por favor, intente nuevamente. Error: ${error}`,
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

			const empleado = await em.findOne(
				Empleado,
				{ id: req.params.id },
				{
					populate: [
						'dependencia.edificio',
						'historialTraslados.dependencia_origen.edificio',
						'historialTraslados.dependencia_destino.edificio',
					],
					filters: { softDelete: false },
					orderBy: {
						historialTraslados: { created_at: 'DESC' },
					},
				}
			);
			if (empleado === null) {
				return sendResponse({ res: res, error: 'Empleado inexistente', status: 404 });
			}
			return sendResponse({ res: res, data: empleado });
		} catch (error) {
			return sendResponse({
				res: res,
				error: `Ocurrió un error inesperado. Por favor, intente nuevamente. Error: ${error}`,
				status: 500,
			});
		}
	};

	post = async (req: Request<{}, {}, ICreateEmpleadoSchema>, res: Response) => {
		try {
			const em = RequestContext.getEntityManager()!;

			const { dni, legajo, nombre, apellido, dependencia_id } = req.body;

			const { error, value } = await createEmpleadoSchema.validate(
				{
					dni,
					legajo,
					nombre,
					apellido,
					dependencia_id,
				},
				{ abortEarly: false }
			);

			if (error) {
				return handleValidationErrors(res, error);
			}

			const empleadoByDNI = await em.findOne(Empleado, { dni }, { filters: { softDelete: false } });

			if (empleadoByDNI !== null) {
				return sendResponse({
					res: res,
					validationErrors: [{ key: 'dni', message: 'Ya existe un empleado con ese DNI' }],
					status: 422,
				});
			}

			const empleadoByLegajo = await em.findOne(
				Empleado,
				{ legajo },
				{ filters: { softDelete: false } }
			);

			if (empleadoByLegajo) {
				return sendResponse({
					res: res,
					validationErrors: [{ key: 'legajo', message: 'Ya existe un empleado con ese legajo' }],
					status: 422,
				});
			}

			const dependencia = await em.findOne(Dependencia, { id: value.dependencia_id });

			if (value.dependencia_id && dependencia === null) {
				return sendResponse({ res: res, error: 'No existe la dependencia seleccionada', status: 404 });
			}

			const empleadoNuevo = await em.create(Empleado, { ...value, dependencia: dependencia });

			await em.persistAndFlush(empleadoNuevo);

			if (dependencia) {
				const nuevoTraslado = await em.create(HistorialTraslado, {
					empleado: empleadoNuevo,
					dependencia_destino: dependencia,
					dependencia_origen: null,
				});

				await em.persistAndFlush(nuevoTraslado);
			}

			const empleadoFormateado = await em.findOne(
				Empleado,
				{ id: empleadoNuevo.id },
				{
					fields: [
						'nombre',
						'apellido',
						'dni',
						'legajo',
						'created_at',
						'deleted_at',
						'dependencia.nombre',
					],
					filters: { softDelete: false },
				}
			);

			return sendResponse({ res: res, data: empleadoFormateado });
		} catch (error) {
			return sendResponse({
				res: res,
				error: `Ocurrió un error inesperado. Por favor, intente nuevamente. Error: ${error}`,
				status: 500,
			});
		}
	};

	patch = async (req: Request<IIdParamSchema, {}, IUpdateEmpleadoSchema>, res: Response) => {
		try {
			const em = RequestContext.getEntityManager()!;

			const { dni, legajo, nombre, apellido } = req.body;

			const { id } = req.params;

			const { error, value } = await updateEmpleadoSchema.validate({
				id,
				dni,
				legajo,
				nombre,
				apellido,
			});

			if (error) {
				return handleValidationErrors(res, error);
			}

			const empleado = await em.findOne(Empleado, { id: value.id });

			if (empleado === null) {
				return sendResponse({ res: res, error: 'Empleado inexistente', status: 404 });
			}

			const empleadoByDNI = await em.findOne(
				Empleado,
				{ dni, id: { $ne: value.id } },
				{ filters: { softDelete: false } }
			);

			if (empleadoByDNI !== null) {
				return sendResponse({
					res: res,
					validationErrors: [{ key: 'dni', message: 'Ya existe un empleado con ese DNI' }],
					status: 422,
				});
			}

			const empleadoByLegajo = await em.findOne(
				Empleado,
				{ legajo, id: { $ne: value.id } },
				{ filters: { softDelete: false } }
			);

			if (empleadoByLegajo) {
				return sendResponse({
					res: res,
					validationErrors: [{ key: 'legajo', message: 'Ya existe un empleado con ese legajo' }],
					status: 422,
				});
			}

			em.assign(empleado, {
				dni: value.dni ?? empleado.dni,
				legajo: value.legajo ?? empleado.legajo,
				nombre: value.nombre ?? empleado.nombre,
				apellido: value.apellido ?? empleado.apellido,
			});

			await em.flush();

			const empleadoFormateado = await em.findOne(
				Empleado,
				{ id: value.id },
				{
					fields: [
						'nombre',
						'apellido',
						'dni',
						'legajo',
						'created_at',
						'deleted_at',
						'dependencia.nombre',
					],
					filters: { softDelete: false },
				}
			);

			return sendResponse({ res: res, data: empleadoFormateado });
		} catch (error) {
			return sendResponse({
				res: res,
				error: `Ocurrió un error inesperado. Por favor, intente nuevamente. Error: ${error}`,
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

			const empleado = await em.findOne(
				Empleado,
				{ id: value.id },
				{ filters: { softDelete: false } }
			);

			if (!empleado) {
				return sendResponse({
					res,
					error: 'Empleado inexistente',
					status: 404,
				});
			}

			if (empleado.deleted_at) {
				empleado.deleted_at = null;
			} else {
				empleado.deleted_at = new Date();
			}

			await em.flush();

			const empleadoFormateado = await em.findOne(
				Empleado,
				{ id: value.id },
				{
					fields: [
						'nombre',
						'apellido',
						'dni',
						'legajo',
						'created_at',
						'deleted_at',
						'dependencia.nombre',
					],
					filters: { softDelete: false },
				}
			);

			return sendResponse({
				res,
				data: empleadoFormateado,
			});
		} catch (error) {
			return sendResponse({
				res,
				error: `Ocurrió un error inesperado. Por favor, intente nuevamente. Error: ${error}`,
				status: 500,
			});
		}
	};

	asociarDependencia = async (
		req: Request<IIdParamSchema, {}, IAsociarDependenciaSchema>,
		res: Response
	) => {
		try {
			const em = RequestContext.getEntityManager()!;

			const { id } = req.params;

			const { dependencia_id } = req.body;

			const { error, value } = await asociarDependenciaSchema.validate({
				dependencia_id,
			});

			if (error) {
				return handleValidationErrors(res, error);
			}

			const empleado = await em.findOne(
				Empleado,
				{ id: id },
				{ populate: ['dependencia'], filters: { softDelete: false } }
			);

			if (empleado === null) {
				return sendResponse({
					res: res,
					error: 'No existe el empleado seleccionado',
					status: 404,
				});
			}

			if (value.dependencia_id === null) {
				const dependenciaActual = empleado.dependencia;

				em.assign(empleado, { dependencia: null });
				await em.persistAndFlush(empleado);

				const nuevoTraslado = await em.create(HistorialTraslado, {
					empleado: empleado,
					dependencia_destino: null,
					dependencia_origen: dependenciaActual ?? null,
				});

				await em.persistAndFlush(nuevoTraslado);

				const empleadoFormateado = await em.findOne(
					Empleado,
					{ id },
					{
						fields: [
							'nombre',
							'apellido',
							'dni',
							'legajo',
							'created_at',
							'deleted_at',
							'dependencia.nombre',
						],
					}
				);

				return sendResponse({ res, data: empleadoFormateado });
			}

			const dependenciaDestino = await em.findOne(
				Dependencia,
				{ id: value.dependencia_id },
				{ populate: ['edificio'] }
			);

			if (dependenciaDestino === null) {
				return sendResponse({
					res: res,
					error: 'No existe la dependencia de destino seleccionada o se encuentra dada de baja',
					status: 404,
				});
			}

			const dependenciaOrigen = await em.findOne(Dependencia, { id: empleado.dependencia?.id });

			let nuevoTraslado = null;
			/* Si tiene una dependencia origen, significa que se está moviendo al empleado, por lo tanto creo un historial traslado */
			if (dependenciaOrigen !== null) {
				if (dependenciaDestino.id === dependenciaOrigen.id) {
					return sendResponse({
						res: res,
						error: 'No se puede mover a un empleado a la misma dependencia',
						status: 400,
					});
				} else {
					nuevoTraslado = await em.create(HistorialTraslado, {
						empleado: empleado,
						dependencia_destino: dependenciaDestino,
						dependencia_origen: dependenciaOrigen,
					});
				}
			} else {
				nuevoTraslado = await em.create(HistorialTraslado, {
					empleado: empleado,
					dependencia_destino: dependenciaDestino,
					dependencia_origen: null,
				});
			}

			em.assign(empleado, {
				dependencia: dependenciaDestino,
			});

			await em.persistAndFlush(nuevoTraslado ? [empleado, nuevoTraslado] : [empleado]);

			const empleadoFormateado = await em.findOne(
				Empleado,
				{ id: id },
				{
					fields: [
						'nombre',
						'apellido',
						'dni',
						'legajo',
						'created_at',
						'deleted_at',
						'dependencia.nombre',
					],
				}
			);

			return sendResponse({ res: res, data: empleadoFormateado });
		} catch (error) {
			return sendResponse({
				res: res,
				error: `Ocurrió un error inesperado al asociar la dependencia al empleado. Por favor, intente nuevamente. Error: ${error}`,
				status: 500,
			});
		}
	};

	getByDependencia = async (req: Request<IIdDependenciaParamSchema, {}, {}>, res: Response) => {
		const em = RequestContext.getEntityManager()!;

		const { dependenciaId } = req.params;

		const { error, value } = await idDependenciaParamSchema.validate({ dependenciaId });
		if (error) return handleValidationErrors(res, error);

		try {
			const dependencia = await em.findOne(
				Dependencia,
				{ id: dependenciaId },
				{ filters: { softDelete: false } }
			);

			if (dependencia === null) {
				return sendResponse({ res: res, error: 'Dependencia inexistente', status: 404 });
			}

			const empleadosByDependencia = await em.find(
				Empleado,
				{
					dependencia: dependencia,
				},
				{
					fields: [
						'nombre',
						'apellido',
						'dni',
						'legajo',
						'created_at',
						'deleted_at',
						'dependencia.nombre',
					],
					filters: { softDelete: false },
				}
			);

			return sendResponse({ res: res, data: empleadosByDependencia });
		} catch (error) {
			return sendResponse({
				res: res,
				error: `Ocurrió un error inesperado al obtener los empleados por dependencia. Por favor, intente nuevamente. Error: ${error}`,
				status: 500,
			});
		}
	};

	getByEdificio = async (req: Request<IIdEdificioParamSchema, {}, {}>, res: Response) => {
		const em = RequestContext.getEntityManager()!;

		const { edificioId } = req.params;

		const { error, value } = await idEdificioParamSchema.validate({ edificioId });
		if (error) return handleValidationErrors(res, error);

		try {
			const edificio = await em.findOne(
				Edificio,
				{ id: edificioId },
				{ filters: { softDelete: false } }
			);

			if (edificio === null) {
				return sendResponse({ res: res, error: 'Edificio inexistente', status: 404 });
			}

			const empleadosByDependencia = await em.find(
				Empleado,
				{
					dependencia: {
						edificio: edificio,
					},
				},
				{
					fields: [
						'nombre',
						'apellido',
						'dni',
						'legajo',
						'created_at',
						'deleted_at',
						'dependencia.nombre',
					],
					filters: { softDelete: false },
				}
			);

			return sendResponse({ res: res, data: empleadosByDependencia });
		} catch (error) {
			return sendResponse({
				res: res,
				error: `Ocurrió un error inesperado al obtener los empleados por edificio. Por favor, intente nuevamente. Error: ${error}`,
				status: 500,
			});
		}
	};
}
