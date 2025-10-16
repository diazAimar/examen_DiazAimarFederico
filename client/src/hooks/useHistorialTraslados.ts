import { useQuery } from '@tanstack/react-query';
import { axiosInstance } from '../lib/axios';
import { GET_EMPLEADOS_QUERY_KEY, GET_HISTORIAL_TRASLADOS_QUERY_KEY } from '../utils/consts';
import type { AxiosError } from 'axios';
import type { ApiResponse } from '../interfaces/api-response';

import type { HistorialTrasladoDTO } from '../interfaces/historial-traslado/historial-traslado';

const historialTrasladoApi = {
	get: async () => {
		const response = await axiosInstance.get<ApiResponse<HistorialTrasladoDTO[] | []>>(
			'/historial-traslados/'
		);
		return response.data.data ?? [];
	},
};

export const useHistorialTraslado = () => {
	const useGetHistorialTrasladosQuery = () => {
		return useQuery<HistorialTrasladoDTO[] | [], AxiosError>({
			queryKey: [GET_HISTORIAL_TRASLADOS_QUERY_KEY],
			queryFn: historialTrasladoApi.get,
		});
	};

	return {
		useGetHistorialTrasladosQuery,
	};
};
