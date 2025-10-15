import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { axiosInstance } from '../lib/axios';
import { useNavigate } from 'react-router';
import { GET_DEPENDENCIA_BY_ID_QUERY_KEY, GET_DEPENDENCIAS_QUERY_KEY } from '../utils/consts';
import type { ApiResponse } from '../interfaces/api-response';
import type { AxiosError } from 'axios';
import type { DependenciaListDTO } from '../interfaces/dependencias/get-dependencias';
import type { DependenciaDetailDTO } from '../interfaces/dependencias/get-dependencia-by-id';
import { notifications } from '@mantine/notifications';
import { modals } from '@mantine/modals';
import type { ICreateDependenciaSchema } from '../schemas/create-dependencia';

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
				const errorMessage = error.response?.data.error;
				notifications.show({
					message:
						typeof errorMessage === 'string'
							? errorMessage
							: `Ocurrió un error. Por favor, intente nuevamente`,
					color: 'red',
				});
			},
		});
	};

	return {
		useGetDependencias,
		useGetDependenciaByIdQuery,
		useCreateDependenciaMutation,
	};
};
