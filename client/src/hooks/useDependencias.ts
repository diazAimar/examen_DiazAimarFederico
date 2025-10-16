import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { axiosInstance } from '../lib/axios';
import { useNavigate } from 'react-router';
import {
	GET_DEPENDENCIA_BY_ID_QUERY_KEY,
	GET_DEPENDENCIAS_QUERY_KEY,
	GET_EDIFICIO_BY_ID_QUERY_KEY,
	GET_EDIFICIOS_QUERY_KEY,
	GET_EMPLEADO_BY_ID_QUERY_KEY,
	GET_EMPLEADOS_QUERY_KEY,
} from '../utils/consts';
import type { ApiResponse } from '../interfaces/api-response';
import type { AxiosError } from 'axios';
import type { DependenciaListDTO } from '../interfaces/dependencias/get-dependencias';
import type { DependenciaDetailDTO } from '../interfaces/dependencias/get-dependencia-by-id';
import { notifications } from '@mantine/notifications';
import { modals } from '@mantine/modals';
import type {
	IAsociarEdificioSchema,
	ICreateDependenciaSchema,
	IUpdateDependenciaSchema,
} from '../schemas/create-dependencia';

const dependenciaApi = {
	get: async () => {
		const response = await axiosInstance.get<ApiResponse<DependenciaListDTO[] | []>>(
			'/dependencias/'
		);
		return response.data.data ?? [];
	},
	getById: async (id: number) => {
		const response = await axiosInstance.get<ApiResponse<DependenciaDetailDTO | null>>(
			`/dependencias/${id}`
		);
		return response.data.data ?? null;
	},
	post: async (submittedData: ICreateDependenciaSchema) => {
		return await axiosInstance.post<ApiResponse<DependenciaListDTO | null>>(
			'/dependencias/',
			submittedData
		);
	},
	patch: async (submittedData: IUpdateDependenciaSchema) => {
		return await axiosInstance.patch<ApiResponse<DependenciaListDTO | null>>(
			`/dependencias/${submittedData.id}`,
			submittedData
		);
	},
	asociarEdificio: async (submittedData: IAsociarEdificioSchema) => {
		return await axiosInstance.patch<ApiResponse<DependenciaListDTO | null>>(
			`/dependencias/${submittedData.id}/asociar_edificio`,
			submittedData
		);
	},
	toggle: async (id: number) => {
		return await axiosInstance.patch<ApiResponse<DependenciaListDTO | null>>(
			`/dependencias/${id}/toggle`
		);
	},
};

export const useDependencia = () => {
	const queryClient = useQueryClient();
	const navigate = useNavigate();

	const useGetDependencias = () => {
		return useQuery<DependenciaListDTO[] | [], AxiosError>({
			queryKey: [GET_DEPENDENCIAS_QUERY_KEY],
			queryFn: dependenciaApi.get,
		});
	};

	const useGetDependenciaByIdQuery = (id: number) => {
		return useQuery<DependenciaDetailDTO | null, AxiosError>({
			queryKey: [GET_DEPENDENCIA_BY_ID_QUERY_KEY, id],
			queryFn: ({ queryKey }) => {
				const [_key, dependencia_id] = queryKey;
				return dependenciaApi.getById(dependencia_id as number);
			},
			enabled: !!id,
		});
	};

	const useCreateDependenciaMutation = () => {
		return useMutation({
			mutationFn: dependenciaApi.post,
			onSuccess: (response) => {
				const newDependencia = response.data.data;
				if (!newDependencia) return;
				queryClient.setQueryData<DependenciaListDTO[]>([GET_DEPENDENCIAS_QUERY_KEY], (oldData) =>
					oldData ? [newDependencia, ...oldData] : [newDependencia]
				);
				notifications.show({
					message: `Dependencia ${newDependencia.nombre} agregada correctamente`,
				});
				modals.close('form-create-dependencia');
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

	const useUpdateDependenciaMutation = () => {
		return useMutation({
			mutationFn: dependenciaApi.patch,
			onSuccess: (response) => {
				const updatedDependencia = response.data.data;
				if (!updatedDependencia) return;
				queryClient.setQueryData<DependenciaListDTO[]>([GET_DEPENDENCIAS_QUERY_KEY], (oldData) => {
					if (!oldData) return [updatedDependencia];
					return oldData.map((dependencia) =>
						dependencia.id === updatedDependencia.id ? updatedDependencia : dependencia
					);
				});
				queryClient.invalidateQueries({
					queryKey: [GET_DEPENDENCIA_BY_ID_QUERY_KEY, updatedDependencia.id],
				});
				queryClient.invalidateQueries({
					queryKey: [GET_EMPLEADOS_QUERY_KEY],
				});
				queryClient.invalidateQueries({
					queryKey: [GET_EMPLEADO_BY_ID_QUERY_KEY],
				});
				notifications.show({
					message: `Dependencia editada correctamente`,
				});
				modals.close('form-edit-dependencia');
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

	const useAsociarEdificioMutation = () => {
		return useMutation({
			mutationFn: dependenciaApi.asociarEdificio,
			onSuccess: (response) => {
				const updatedDependencia = response.data.data;
				if (!updatedDependencia) return;
				queryClient.setQueryData<DependenciaListDTO[]>([GET_DEPENDENCIAS_QUERY_KEY], (oldData) => {
					if (!oldData) return [updatedDependencia];
					return oldData.map((dependencia) =>
						dependencia.id === updatedDependencia.id ? updatedDependencia : dependencia
					);
				});
				queryClient.invalidateQueries({
					queryKey: [GET_DEPENDENCIA_BY_ID_QUERY_KEY, updatedDependencia.id],
				});
				queryClient.invalidateQueries({
					queryKey: [GET_EMPLEADO_BY_ID_QUERY_KEY],
				});
				notifications.show({
					message: `Dependencia ${
						updatedDependencia.edificio === null ? 'eliminada de ' : 'asociada a '
					} el edificio correctamente`,
				});
				modals.close('form-asociar-edificio-dependencia');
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

	const useToggleAltaBajaDependencia = () => {
		return useMutation({
			mutationFn: dependenciaApi.toggle,
			onSuccess: (response) => {
				const updatedDependencia = response.data.data;
				if (!updatedDependencia) return;
				queryClient.setQueryData<DependenciaListDTO[]>([GET_DEPENDENCIAS_QUERY_KEY], (oldData) => {
					if (!oldData) return [updatedDependencia];
					return oldData.map((dependencia) =>
						dependencia.id === updatedDependencia.id ? updatedDependencia : dependencia
					);
				});
				queryClient.invalidateQueries({
					queryKey: [GET_DEPENDENCIA_BY_ID_QUERY_KEY, updatedDependencia.id],
				});
				queryClient.invalidateQueries({
					queryKey: [GET_EMPLEADOS_QUERY_KEY],
				});
				queryClient.invalidateQueries({
					queryKey: [GET_EMPLEADO_BY_ID_QUERY_KEY],
				});
				queryClient.invalidateQueries({
					queryKey: [GET_EDIFICIOS_QUERY_KEY],
				});
				queryClient.invalidateQueries({
					queryKey: [GET_EDIFICIO_BY_ID_QUERY_KEY],
				});
				notifications.show({
					message: `Dependencia ${
						updatedDependencia.deleted_at === null ? 'reactivada' : 'dada de baja'
					} correctamente`,
				});
				modals.close('toggle-dependencia');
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

	return {
		useGetDependencias,
		useGetDependenciaByIdQuery,
		useCreateDependenciaMutation,
		useUpdateDependenciaMutation,
		useAsociarEdificioMutation,
		useToggleAltaBajaDependencia,
	};
};
