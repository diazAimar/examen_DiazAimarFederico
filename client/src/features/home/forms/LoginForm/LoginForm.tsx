import { Button, Fieldset, Loader, PasswordInput, Stack, TextInput } from '@mantine/core';
import { useAuth } from '../../../../hooks/useAuth';
import { Controller, useForm, type SubmitHandler } from 'react-hook-form';
import Joi from 'joi';
import { joiResolver } from '@hookform/resolvers/joi';
import { handleValidationErrors } from '../../../../utils/handleValidationErrors';
import type { AxiosError } from 'axios';
import type { ApiResponse } from '../../../../interfaces/api-response';

export interface ILogInSchema {
	username: string;
	password: string;
}

export const logInSchema = Joi.object<ILogInSchema>({
	username: Joi.string().required().messages({
		'any.required': 'El nombre de usuario requerido',
		'string.empty': 'El nombre de usuario requerido',
	}),
	password: Joi.string().min(8).required().messages({
		'any.required': 'La contraseña es requerida',
		'string.empty': 'La contraseña es requerida',
		'string.min': 'La contraseña debe tener minimo 8 caracteres',
	}),
});

export const LoginForm = () => {
	const { useLogInMutation } = useAuth();
	const { mutateAsync, isPending, isSuccess } = useLogInMutation();

	const {
		control,
		handleSubmit,
		setError,
		formState: { errors },
	} = useForm<ILogInSchema>({
		resolver: joiResolver(logInSchema),
		defaultValues: {
			username: '',
			password: '',
		},
	});

	const onSubmit: SubmitHandler<ILogInSchema> = async (data) => {
		try {
			await mutateAsync(data);
		} catch (error) {
			handleValidationErrors<ILogInSchema>(error as AxiosError<ApiResponse<null>>, setError);
		}
	};

	return (
		<form onSubmit={handleSubmit(onSubmit)} style={{ width: '320px' }}>
			<Fieldset variant='unstyled' disabled={isPending || isSuccess}>
				<Stack gap={'md'}>
					<Controller
						name='username'
						control={control}
						render={({ field }) => (
							<TextInput label='Usuario' {...field} error={errors.username?.message} />
						)}
					/>

					<Controller
						name='password'
						control={control}
						render={({ field }) => (
							<PasswordInput label='Contraseña' {...field} error={errors.password?.message} />
						)}
					/>
					<Button type='submit' fullWidth>
						{isPending ? (
							<>
								<Loader color='white' size={25} mr={8} />
								Iniciando sesión
							</>
						) : (
							'Iniciar sesión'
						)}
					</Button>
				</Stack>
			</Fieldset>
		</form>
	);
};
