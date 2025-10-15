import { useQuery, useQueryClient } from '@tanstack/react-query';
import { axiosInstance } from '../lib/axios';
import { useNavigate } from 'react-router';
import {
	GET_DEPENDENCIA_BY_ID_QUERY_KEY,
	GET_DEPENDENCIAS_QUERY_KEY,
	GET_EDIFICIOS_QUERY_KEY,
} from '../utils/consts';
import type { ApiResponse } from '../interfaces/api-response';
import type { AxiosError } from 'axios';
import type { DependenciaListDTO } from '../interfaces/dependencias/get-dependencias';
import type { EdificioListDTO } from '../interfaces/edificios/get-edificios';
import type { EdificioDTO } from '../interfaces/edificios/edificio';

const edificioApi = {
	get: async () => {
		const response = await axiosInstance.get<ApiResponse<EdificioListDTO[] | []>>('/edificios/');
		return response.data.data ?? [];
	},
	/* getById: async (id: number) => {
		const response = await axiosInstance.get<ApiResponse<DependenciaDetailDTO | null>>(
			`/edificios/${id}`
		);
		return response.data.data ?? null;
	}, */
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

	/* const useGetEdificioByIdQuery = (id: number) => {
		return useQuery<DependenciaDetailDTO | null, AxiosError>({
			queryKey: [GET_DEPENDENCIA_BY_ID_QUERY_KEY, id],
			queryFn: ({ queryKey }) => {
				const [_key, dependencia_id] = queryKey;
				return edificioApi.getById(dependencia_id as number);
			},
			enabled: !!id,
		});
	}; */

	return {
		useGetEdificios,
		/* useGetEdificioByIdQuery, */
	};
};
