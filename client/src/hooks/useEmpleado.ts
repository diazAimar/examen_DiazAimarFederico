import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { axiosInstance } from '../lib/axios';
import { useNavigate } from 'react-router';
import { GET_EMPLEADO_BY_ID_QUERY_KEY, GET_EMPLEADOS_QUERY_KEY } from '../utils/consts';
import type { ApiResponse } from '../interfaces/api-response';
import type { EmpleadoListDTO } from '../interfaces/empleados/get-empleados';
import type { AxiosError } from 'axios';
import type { EmpleadoDetailDTO } from '../interfaces/empleados/get-empleado-by-id';
import type { ICreateEmpleadoSchema } from '../schemas/create-empleado';
import { modals } from '@mantine/modals';
import { notifications } from '@mantine/notifications';

const empleadoApi = {
	get: async () => {
		const response = await axiosInstance.get<ApiResponse<EmpleadoListDTO[] | []>>('/empleados/');
		return response.data.data ?? [];
	},
	getById: async (id: number) => {
		console.log(id);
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
				console.log(error);
			},
		});
	};

	return {
		useGetEmpleadosQuery,
		useGetEmpleadoByIdQuery,
		useCreateEmpleadoMutation,
	};
};
