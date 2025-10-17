import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { axiosInstance } from '../lib/axios';
import { useNavigate } from 'react-router';
import {
	GET_DEPENDENCIA_BY_ID_QUERY_KEY,
	GET_EMPLEADO_BY_ID_QUERY_KEY,
	GET_EMPLEADOS_BY_DEPENDENCIA_QUERY_KEY,
	GET_EMPLEADOS_BY_EDIFICIO_QUERY_KEY,
	GET_EMPLEADOS_QUERY_KEY,
} from '../utils/consts';
import type { ApiResponse } from '../interfaces/api-response';
import type { EmpleadoListDTO } from '../interfaces/empleados/get-empleados';
import type { AxiosError } from 'axios';
import type { EmpleadoDetailDTO } from '../interfaces/empleados/get-empleado-by-id';
import type { ICreateEmpleadoSchema } from '../schemas/create-empleado';
import { modals } from '@mantine/modals';
import { notifications } from '@mantine/notifications';
import type { IUpdateEmpleadoSchema } from '../schemas/update-empleado';
import type { IAsociarDependenciaSchema } from '../schemas/asociar-dependencia';

const empleadoApi = {
	get: async () => {
		const response = await axiosInstance.get<ApiResponse<EmpleadoListDTO[] | []>>('/empleados/');
		return response.data.data ?? [];
	},
	getById: async (id: number) => {
		const response = await axiosInstance.get<ApiResponse<EmpleadoDetailDTO | null>>(
			`/empleados/${id}`
		);
		return response.data.data ?? null;
	},
	post: async (submittedData: ICreateEmpleadoSchema) => {
		return await axiosInstance.post<ApiResponse<EmpleadoListDTO | null>>(
			'/empleados/',
			submittedData
		);
	},
	patch: async (submittedData: IUpdateEmpleadoSchema) => {
		return await axiosInstance.patch<ApiResponse<EmpleadoListDTO | null>>(
			`/empleados/${submittedData.id}`,
			submittedData
		);
	},
	asociarDependencia: async (submittedData: IAsociarDependenciaSchema) => {
		return await axiosInstance.patch<ApiResponse<EmpleadoListDTO | null>>(
			`/empleados/${submittedData.id}/asociar_dependencia`,
			submittedData
		);
	},
	toggle: async (id: number) => {
		return await axiosInstance.patch<ApiResponse<EmpleadoListDTO | null>>(
			`/empleados/${id}/toggle`
		);
	},
	getByDependencia: async (id: number) => {
		const response = await axiosInstance.get<ApiResponse<EmpleadoListDTO[] | []>>(
			`/empleados/por_dependencia/${id}`
		);
		return response.data.data ?? [];
	},
	getByEdificio: async (id: number) => {
		const response = await axiosInstance.get<ApiResponse<EmpleadoListDTO[] | []>>(
			`/empleados/por_edificio/${id}`
		);
		return response.data.data ?? [];
	},
};

export const useEmpleado = () => {
	const queryClient = useQueryClient();
	const navigate = useNavigate();

	const useGetEmpleadosQuery = () => {
		return useQuery<EmpleadoListDTO[] | [], AxiosError>({
			queryKey: [GET_EMPLEADOS_QUERY_KEY],
			queryFn: empleadoApi.get,
		});
	};

	const useGetEmpleadoByIdQuery = (id: number) => {
		return useQuery<EmpleadoDetailDTO | null, AxiosError>({
			queryKey: [GET_EMPLEADO_BY_ID_QUERY_KEY, id],
			queryFn: ({ queryKey }) => {
				const [_key, empleado_id] = queryKey;
				return empleadoApi.getById(empleado_id as number);
			},
			enabled: !!id,
		});
	};

	const useCreateEmpleadoMutation = () => {
		return useMutation({
			mutationFn: empleadoApi.post,
			onSuccess: (response) => {
				const newEmpleado = response.data.data;
				if (!newEmpleado) return;
				queryClient.setQueryData<EmpleadoListDTO[]>([GET_EMPLEADOS_QUERY_KEY], (oldData) =>
					oldData ? [...oldData, newEmpleado] : [newEmpleado]
				);
				notifications.show({
					message: `Empleado ${newEmpleado.nombre} ${newEmpleado.apellido} agregado correctamente`,
				});
				modals.close('form-create-empleado');
			},
			onError: (error: AxiosError<ApiResponse<string>>) => {
				if (error.response?.status !== 422) {
					const errorMessage = error.response?.data.error;
					notifications.show({
						message:
							typeof errorMessage === 'string'
								? errorMessage
								: `Ocurrió un error. Por favor, intente nuevamente`,
						color: 'red',
					});
				}
			},
		});
	};

	const useUpdateEmpleadoMutation = () => {
		return useMutation({
			mutationFn: empleadoApi.patch,
			onSuccess: (response) => {
				const updatedEmpleado = response.data.data;
				if (!updatedEmpleado) return;
				queryClient.setQueryData<EmpleadoListDTO[]>([GET_EMPLEADOS_QUERY_KEY], (oldData) => {
					if (!oldData) return [updatedEmpleado];
					return oldData.map((empleado) =>
						empleado.id === updatedEmpleado.id ? updatedEmpleado : empleado
					);
				});
				queryClient.invalidateQueries({
					queryKey: [GET_EMPLEADO_BY_ID_QUERY_KEY, updatedEmpleado.id],
				});
				notifications.show({
					message: `Empleado editado correctamente`,
				});
				modals.close('form-edit-empleado');
			},
			onError: (error: AxiosError<ApiResponse<string>>) => {
				notifications.show({
					message:
						typeof error === 'string' ? error : `Ocurrió un error. Por favor, intente nuevamente`,
					color: 'red',
				});
			},
		});
	};

	const useAsociarDependenciaMutation = () => {
		return useMutation({
			mutationFn: empleadoApi.asociarDependencia,
			onSuccess: (response) => {
				const updatedEmpleado = response.data.data;
				if (!updatedEmpleado) return;
				queryClient.setQueryData<EmpleadoListDTO[]>([GET_EMPLEADOS_QUERY_KEY], (oldData) => {
					if (!oldData) return [updatedEmpleado];
					return oldData.map((empleado) =>
						empleado.id === updatedEmpleado.id ? updatedEmpleado : empleado
					);
				});
				queryClient.invalidateQueries({
					queryKey: [GET_EMPLEADO_BY_ID_QUERY_KEY, updatedEmpleado.id],
				});
				queryClient.invalidateQueries({
					queryKey: [GET_DEPENDENCIA_BY_ID_QUERY_KEY, updatedEmpleado?.dependencia?.id],
				});
				notifications.show({
					message: `Empleado ${
						updatedEmpleado.dependencia === null ? 'eliminado de ' : 'asociado a '
					} la dependencia correctamente`,
				});
				modals.close('form-asociar-dependencia-empleado');
			},
			onError: (error: AxiosError<ApiResponse<string>>) => {
				if (error.response?.status !== 422) {
					const errorMessage = error.response?.data.error;
					notifications.show({
						message:
							typeof errorMessage === 'string'
								? errorMessage
								: `Ocurrió un error. Por favor, intente nuevamente`,
						color: 'red',
					});
				}
			},
		});
	};

	const useToggleAltaBajaEmpleado = () => {
		return useMutation({
			mutationFn: empleadoApi.toggle,
			onSuccess: (response) => {
				const updatedEmpleado = response.data.data;
				if (!updatedEmpleado) return;
				queryClient.setQueryData<EmpleadoListDTO[]>([GET_EMPLEADOS_QUERY_KEY], (oldData) => {
					if (!oldData) return [updatedEmpleado];
					return oldData.map((empleado) =>
						empleado.id === updatedEmpleado.id ? updatedEmpleado : empleado
					);
				});
				queryClient.invalidateQueries({
					queryKey: [GET_EMPLEADO_BY_ID_QUERY_KEY, updatedEmpleado.id],
				});
				notifications.show({
					message: `Empleado ${
						updatedEmpleado.deleted_at === null ? 'reactivado' : 'dado de baja'
					} correctamente`,
				});
				modals.close('dar-de-baja-empleado');
			},
			onError: (error: AxiosError<ApiResponse<string>>) => {
				if (error.response?.status !== 422) {
					const errorMessage = error.response?.data.error;
					notifications.show({
						message:
							typeof errorMessage === 'string'
								? errorMessage
								: `Ocurrió un error. Por favor, intente nuevamente`,
						color: 'red',
					});
				}
			},
		});
	};

	const useGetEmpleadosByDependenciaQuery = (id: string) => {
		return useQuery<EmpleadoListDTO[] | [], AxiosError>({
			queryKey: [GET_EMPLEADOS_BY_DEPENDENCIA_QUERY_KEY, id],
			queryFn: ({ queryKey }) => {
				const [, dependenciaId] = queryKey;
				return empleadoApi.getByDependencia(dependenciaId as number);
			},
			enabled: !!id,
		});
	};

	const useGetEmpleadosByEdificioQuery = (id: string) => {
		return useQuery<EmpleadoListDTO[] | [], AxiosError>({
			queryKey: [GET_EMPLEADOS_BY_EDIFICIO_QUERY_KEY, id],
			queryFn: ({ queryKey }) => {
				const [, edificioId] = queryKey;
				return empleadoApi.getByEdificio(edificioId as number);
			},
			enabled: !!id,
		});
	};

	return {
		useGetEmpleadosQuery,
		useGetEmpleadoByIdQuery,
		useCreateEmpleadoMutation,
		useUpdateEmpleadoMutation,
		useAsociarDependenciaMutation,
		useToggleAltaBajaEmpleado,
		useGetEmpleadosByDependenciaQuery,
		useGetEmpleadosByEdificioQuery,
	};
};
