import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { axiosInstance } from '../lib/axios';
import { GET_USER_QUERY_KEY } from '../utils/consts';
import type { ApiResponse } from '../interfaces/api-response';
import type { AxiosError } from 'axios';

import type { Usuario } from '../interfaces/usuario/usuario';
import type { ILogInSchema } from '../features/home/forms/LoginForm/LoginForm';
import { notifications } from '@mantine/notifications';

const authApi = {
	get: async () => {
		const response = await axiosInstance.get<ApiResponse<Usuario>>('/auth/user/');
		return response.data.data;
	},
	post: async (submittedData: ILogInSchema) => {
		return await axiosInstance.post<ApiResponse<Usuario | null>>('/auth/login/', submittedData);
	},
	logout: async (): Promise<void> => {
		return await axiosInstance.post('/auth/logout');
	},
};

export const useAuth = () => {
	const queryClient = useQueryClient();

	const useGetUserQuery = () => {
		return useQuery<Usuario | null, AxiosError>({
			queryKey: [GET_USER_QUERY_KEY],
			queryFn: authApi.get,
			retry: false,
		});
	};

	const useLogInMutation = () => {
		return useMutation({
			mutationFn: authApi.post,
			onSuccess: (response) => {
				queryClient.setQueryData([GET_USER_QUERY_KEY], response.data.data);
				notifications.show({
					message: `Inicio sesión correctamente`,
				});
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

	const useLogoutMutation = () => {
		return useMutation({
			mutationFn: authApi.logout,
			onSuccess: () => {
				queryClient.setQueryData([GET_USER_QUERY_KEY], null);
				queryClient.invalidateQueries();
			},
			onError: (error: AxiosError) => {
				if (error?.status === 401) {
					queryClient.setQueryData([GET_USER_QUERY_KEY], null);
				} else {
					const errorMessage =
						(error as AxiosError<ApiResponse<null>>).response?.data?.error || 'Please try again.';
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
		useGetUserQuery,
		useLogInMutation,
		useLogoutMutation,
	};
};
