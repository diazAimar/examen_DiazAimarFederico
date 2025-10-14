import { joiResolver } from '@hookform/resolvers/joi';
import { Button, Fieldset, Loader, NumberInput, Stack, TextInput } from '@mantine/core';
import { Controller, useForm, type SubmitHandler } from 'react-hook-form';
import { handleValidationErrors } from '../../../../utils/handleValidationErrors';
import type { AxiosError } from 'axios';
import { useEmpleado } from '../../../../hooks/useEmpleado';
import type { ApiResponse } from '../../../../interfaces/api-response';
import type { EmpleadoListDTO } from '../../../../interfaces/empleados/get-empleados';
import {
	updateEmpleadoSchema,
	type IUpdateEmpleadoSchema,
} from '../../../../schemas/update-empleado';

interface ModalFormUpdateEmpleadoProps {
	empleado: EmpleadoListDTO;
}
export const FormUpdateEmpleado = ({ empleado }: ModalFormUpdateEmpleadoProps) => {
	const { useUpdateEmpleadoMutation } = useEmpleado();
	const { mutateAsync, isPending, isSuccess } = useUpdateEmpleadoMutation();

	const {
		control,
		handleSubmit,
		setError,
		formState: { errors, isDirty },
	} = useForm<IUpdateEmpleadoSchema>({
		resolver: joiResolver(updateEmpleadoSchema),
		defaultValues: {
			id: empleado.id,
			nombre: empleado.nombre,
			apellido: empleado.apellido,
			dni: empleado.dni,
			legajo: empleado.legajo,
		},
	});

	const onSubmit: SubmitHandler<IUpdateEmpleadoSchema> = async (data) => {
		try {
			await mutateAsync(data);
		} catch (error) {
			handleValidationErrors<IUpdateEmpleadoSchema>(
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
						name='apellido'
						control={control}
						render={({ field }) => (
							<TextInput label='Apellido' {...field} error={errors.apellido?.message} />
						)}
					/>
					<Controller
						name='dni'
						control={control}
						render={({ field }) => (
							<NumberInput
								hideControls
								min={100000}
								max={99999999}
								label='DNI'
								{...field}
								error={errors.dni?.message}
							/>
						)}
					/>
					<Controller
						name='legajo'
						control={control}
						render={({ field }) => (
							<NumberInput
								hideControls
								min={1}
								max={99999}
								label='Legajo'
								{...field}
								error={errors.legajo?.message}
							/>
						)}
					/>
				</Stack>
				<Button type='submit' fullWidth mt='sm' disabled={!isDirty}>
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
