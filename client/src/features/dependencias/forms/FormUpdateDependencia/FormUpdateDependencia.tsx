import { joiResolver } from '@hookform/resolvers/joi';
import { Button, Fieldset, Loader, NumberInput, Select, Stack, TextInput } from '@mantine/core';
import { Controller, useForm, type SubmitHandler } from 'react-hook-form';
import { handleValidationErrors } from '../../../../utils/handleValidationErrors';
import type { AxiosError } from 'axios';
import type { ApiResponse } from '../../../../interfaces/api-response';
import { useDependencia } from '../../../../hooks/useDependencias';
import { useEdificio } from '../../../../hooks/useEdificio';
import {
	updateDependenciaSchema,
	type IUpdateDependenciaSchema,
} from '../../../../schemas/create-dependencia';
import type { DependenciaListDTO } from '../../../../interfaces/dependencias/get-dependencias';

interface ModalFormUpdateDependenciaProps {
	dependencia: DependenciaListDTO;
}

export const FormUpdateDependencia = ({ dependencia }: ModalFormUpdateDependenciaProps) => {
	const { useUpdateDependenciaMutation } = useDependencia();
	const { mutateAsync, isPending, isSuccess } = useUpdateDependenciaMutation();

	const {
		control,
		handleSubmit,
		setError,
		formState: { errors },
	} = useForm<IUpdateDependenciaSchema>({
		resolver: joiResolver(updateDependenciaSchema),
		defaultValues: {
			id: dependencia.id,
			nombre: dependencia.nombre,
			numero_de_oficina: dependencia.numero_de_oficina,
		},
	});

	const onSubmit: SubmitHandler<IUpdateDependenciaSchema> = async (data) => {
		try {
			await mutateAsync(data);
		} catch (error) {
			handleValidationErrors<IUpdateDependenciaSchema>(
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
						name='numero_de_oficina'
						control={control}
						render={({ field }) => (
							<NumberInput
								hideControls
								min={1}
								label='Número de Oficina'
								{...field}
								error={errors.numero_de_oficina?.message}
							/>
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
