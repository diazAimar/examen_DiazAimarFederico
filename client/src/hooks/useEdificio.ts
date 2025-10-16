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
import type { EdificioListDTO } from '../interfaces/edificios/get-edificios';
import type { EdificioDetailDTO } from '../interfaces/edificios/get-edificio-by-id';
import type { ICreateEdificioSchema, IUpdateEdificioSchema } from '../schemas/create-edificio';
import { notifications } from '@mantine/notifications';
import { modals } from '@mantine/modals';

const edificioApi = {
	get: async () => {
		const response = await axiosInstance.get<ApiResponse<EdificioListDTO[] | []>>('/edificios/');
		return response.data.data ?? [];
	},
	getById: async (id: number) => {
		const response = await axiosInstance.get<ApiResponse<EdificioDetailDTO | null>>(
			`/edificios/${id}`
		);
		return response.data.data ?? null;
	},
	post: async (submittedData: ICreateEdificioSchema) => {
		return await axiosInstance.post<ApiResponse<EdificioListDTO | null>>(
			'/edificios/',
			submittedData
		);
	},
	patch: async (submittedData: IUpdateEdificioSchema) => {
		return await axiosInstance.patch<ApiResponse<EdificioListDTO | null>>(
			`/edificios/${submittedData.id}`,
			submittedData
		);
	},
	toggle: async (id: number) => {
		return await axiosInstance.patch<ApiResponse<EdificioListDTO | null>>(
			`/edificios/${id}/toggle`
		);
	},
};

export const useEdificio = () => {
	const queryClient = useQueryClient();
	const navigate = useNavigate();

	const useGetEdificios = () => {
		return useQuery<EdificioListDTO[] | [], AxiosError>({
			queryKey: [GET_EDIFICIOS_QUERY_KEY],
			queryFn: edificioApi.get,
		});
	};

	const useGetEdificioByIdQuery = (id: number) => {
		return useQuery<EdificioDetailDTO | null, AxiosError>({
			queryKey: [GET_EDIFICIO_BY_ID_QUERY_KEY, id],
			queryFn: ({ queryKey }) => {
				const [_key, edificio_id] = queryKey;
				return edificioApi.getById(edificio_id as number);
			},
			enabled: !!id,
		});
	};

	const useCreateEdificioMutation = () => {
		return useMutation({
			mutationFn: edificioApi.post,
			onSuccess: (response) => {
				const newEdificio = response.data.data;
				if (!newEdificio) return;
				queryClient.setQueryData<EdificioListDTO[]>([GET_EDIFICIOS_QUERY_KEY], (oldData) => {
					return oldData ? [newEdificio, ...oldData] : [newEdificio];
				});
				notifications.show({
					message: `Edificio ${newEdificio.nombre} agregado correctamente`,
				});
				modals.close('form-create-edificio');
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

	const useUpdateEdificioMutation = () => {
		return useMutation({
			mutationFn: edificioApi.patch,
			onSuccess: (response) => {
				const updatedEdificio = response.data.data;
				if (!updatedEdificio) return;
				queryClient.setQueryData<EdificioListDTO[]>([GET_EDIFICIOS_QUERY_KEY], (oldData) => {
					if (!oldData) return [updatedEdificio];
					return oldData.map((edificio) =>
						edificio.id === updatedEdificio.id ? updatedEdificio : edificio
					);
				});
				queryClient.invalidateQueries({
					queryKey: [GET_EDIFICIO_BY_ID_QUERY_KEY, updatedEdificio.id],
				});
				queryClient.invalidateQueries({
					queryKey: [GET_EMPLEADOS_QUERY_KEY],
				});
				queryClient.invalidateQueries({
					queryKey: [GET_EMPLEADO_BY_ID_QUERY_KEY],
				});
				queryClient.invalidateQueries({
					queryKey: [GET_DEPENDENCIAS_QUERY_KEY],
				});
				queryClient.invalidateQueries({
					queryKey: [GET_DEPENDENCIA_BY_ID_QUERY_KEY],
				});
				notifications.show({
					message: `Edificio editado correctamente`,
				});
				modals.close('form-edit-edificio');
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

	const useToggleAltaBajaEdificio = () => {
		return useMutation({
			mutationFn: edificioApi.toggle,
			onSuccess: (response) => {
				const updatedEdificio = response.data.data;
				if (!updatedEdificio) return;
				queryClient.setQueryData<EdificioListDTO[]>([GET_EDIFICIOS_QUERY_KEY], (oldData) => {
					if (!oldData) return [updatedEdificio];
					return oldData.map((dependencia) =>
						dependencia.id === updatedEdificio.id ? updatedEdificio : dependencia
					);
				});
				queryClient.invalidateQueries({
					queryKey: [GET_EDIFICIO_BY_ID_QUERY_KEY, updatedEdificio.id],
				});
				queryClient.invalidateQueries({
					queryKey: [GET_EMPLEADOS_QUERY_KEY],
				});
				queryClient.invalidateQueries({
					queryKey: [GET_EMPLEADO_BY_ID_QUERY_KEY],
				});
				queryClient.invalidateQueries({
					queryKey: [GET_DEPENDENCIAS_QUERY_KEY],
				});
				queryClient.invalidateQueries({
					queryKey: [GET_DEPENDENCIA_BY_ID_QUERY_KEY],
				});
				notifications.show({
					message: `Edificio ${
						updatedEdificio.deleted_at === null ? 'reactivado' : 'dado de baja'
					} correctamente`,
				});
				modals.close('toggle-edificio');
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
		useGetEdificios,
		useGetEdificioByIdQuery,
		useCreateEdificioMutation,
		useUpdateEdificioMutation,
		useToggleAltaBajaEdificio,
	};
};
