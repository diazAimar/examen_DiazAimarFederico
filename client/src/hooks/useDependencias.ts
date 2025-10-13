import { useQuery, useQueryClient } from '@tanstack/react-query';
import { axiosInstance } from '../lib/axios';
import { useNavigate } from 'react-router';
import { GET_DEPENDENCIAS_QUERY_KEY } from '../utils/consts';
import type { ApiResponse } from '../interfaces/api-response';
import type { AxiosError } from 'axios';
import type { DependenciaListDTO } from '../interfaces/dependencias/get-dependencias';

const dependenciaApi = {
	get: async () => {
		const response = await axiosInstance.get<ApiResponse<DependenciaListDTO[] | []>>(
			'/dependencias/'
		);
		return response.data.data ?? [];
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

	return {
		useGetDependencias,
	};
};
