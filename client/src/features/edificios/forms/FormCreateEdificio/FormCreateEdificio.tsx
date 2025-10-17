import { joiResolver } from '@hookform/resolvers/joi';
import { Button, Fieldset, Loader, NumberInput, Stack, TextInput } from '@mantine/core';
import { Controller, useForm, type SubmitHandler } from 'react-hook-form';
import { handleValidationErrors } from '../../../../utils/handleValidationErrors';
import type { AxiosError } from 'axios';
import type { ApiResponse } from '../../../../interfaces/api-response';
import { useEdificio } from '../../../../hooks/useEdificio';
import {
	createEdificioSchema,
	type ICreateEdificioSchema,
} from '../../../../schemas/create-edificio';

export const FormCreateEdificio = () => {
	const { useCreateEdificioMutation } = useEdificio();
	const { mutateAsync, isPending, isSuccess } = useCreateEdificioMutation();

	const {
		control,
		handleSubmit,
		setError,
		formState: { errors },
	} = useForm<ICreateEdificioSchema>({
		resolver: joiResolver(createEdificioSchema),
		defaultValues: {
			nombre: '',
			calle: '',
			numero: undefined,
			piso: '',
		},
	});

	const onSubmit: SubmitHandler<ICreateEdificioSchema> = async (data) => {
		try {
			await mutateAsync(data);
		} catch (error) {
			handleValidationErrors<ICreateEdificioSchema>(
				error as AxiosError<ApiResponse<null>>,
				setError
			);
		}
	};

	return (
		<form onSubmit={handleSubmit(onSubmit)}>
			<Fieldset variant='unstyled' disabled={isPending || isSuccess}>
				<Stack gap={'md'}>
					<Controller
						name='nombre'
						control={control}
						render={({ field }) => (
							<TextInput label='Nombre' {...field} error={errors.nombre?.message} />
						)}
					/>
					<Controller
						name='calle'
						control={control}
						render={({ field }) => (
							<TextInput label='Calle' {...field} error={errors.calle?.message} />
						)}
					/>
					<Controller
						name='numero'
						control={control}
						render={({ field }) => (
							<NumberInput
								allowNegative={false}
								hideControls
								label='Número'
								{...field}
								error={errors.numero?.message}
							/>
						)}
					/>
					<Controller
						name='piso'
						control={control}
						render={({ field }) => (
							<TextInput min={1} label='Piso' {...field} error={errors.piso?.message} />
						)}
					/>
				</Stack>
				<Button type='submit' fullWidth mt='sm'>
					{isPending ? (
						<>
							<Loader color='white' size={25} mr={8} />
							Agregando edificio
						</>
					) : (
						'Agregar edificio'
					)}
				</Button>
			</Fieldset>
		</form>
	);
};
