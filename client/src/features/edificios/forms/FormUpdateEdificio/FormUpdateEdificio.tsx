import { joiResolver } from '@hookform/resolvers/joi';
import { Button, Fieldset, Loader, NumberInput, Stack, TextInput } from '@mantine/core';
import { Controller, useForm, type SubmitHandler } from 'react-hook-form';
import { handleValidationErrors } from '../../../../utils/handleValidationErrors';
import type { AxiosError } from 'axios';
import type { ApiResponse } from '../../../../interfaces/api-response';
import type { EdificioListDTO } from '../../../../interfaces/edificios/get-edificios';
import {
	updateEdificioSchema,
	type IUpdateEdificioSchema,
} from '../../../../schemas/create-edificio';
import { useEdificio } from '../../../../hooks/useEdificio';

interface ModalFormUpdateEdificioProps {
	edificio: EdificioListDTO;
}

export const FormUpdateEdificio = ({ edificio }: ModalFormUpdateEdificioProps) => {
	const { useUpdateEdificioMutation } = useEdificio();
	const { mutateAsync, isPending, isSuccess } = useUpdateEdificioMutation();

	const {
		control,
		handleSubmit,
		setError,
		formState: { errors },
	} = useForm<IUpdateEdificioSchema>({
		resolver: joiResolver(updateEdificioSchema),
		defaultValues: {
			id: edificio.id,
			nombre: edificio.nombre,
			calle: edificio.calle,
			numero: edificio.numero,
			piso: edificio.piso,
		},
	});

	const onSubmit: SubmitHandler<IUpdateEdificioSchema> = async (data) => {
		try {
			await mutateAsync(data);
		} catch (error) {
			handleValidationErrors<IUpdateEdificioSchema>(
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
								hideControls
								allowNegative={false}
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
							<TextInput label='Piso' {...field} error={errors.piso?.message} />
						)}
					/>
				</Stack>
				<Button type='submit' fullWidth mt='sm'>
					{isPending ? (
						<>
							<Loader color='white' size={25} mr={8} />
							Guardando cambios
						</>
					) : (
						'Guardar cambios'
					)}
				</Button>
			</Fieldset>
		</form>
	);
};
