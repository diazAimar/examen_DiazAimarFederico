import { joiResolver } from '@hookform/resolvers/joi';
import {
	ActionIcon,
	Autocomplete,
	Button,
	Fieldset,
	Loader,
	NumberInput,
	Select,
	Stack,
	Text,
	TextInput,
} from '@mantine/core';
import { Controller, useForm, type SubmitHandler } from 'react-hook-form';
import { handleValidationErrors } from '../../../../utils/handleValidationErrors';
import {
	createEmpleadoSchema,
	type ICreateEmpleadoSchema,
} from '../../../../schemas/create-empleado';
import type { AxiosError } from 'axios';
import { useEmpleado } from '../../../../hooks/useEmpleado';
import type { ApiResponse } from '../../../../interfaces/api-response';
import { useDependencia } from '../../../../hooks/useDependencias';

export const FormCreateEmpleado = () => {
	const { useCreateEmpleadoMutation } = useEmpleado();
	const { mutateAsync, isPending, isSuccess } = useCreateEmpleadoMutation();

	const { useGetDependencias } = useDependencia();
	const { data: dependencias, isLoading } = useGetDependencias();

	const {
		control,
		handleSubmit,
		setValue,
		setError,
		formState: { errors },
	} = useForm<ICreateEmpleadoSchema>({
		resolver: joiResolver(createEmpleadoSchema),
		defaultValues: {
			nombre: 'Federico',
			apellido: 'Diaz Aimar',
			dni: 41092045,
			legajo: 2222,
		},
	});

	const onSubmit: SubmitHandler<ICreateEmpleadoSchema> = async (data) => {
		try {
			await mutateAsync(data);
		} catch (error) {
			console.log(error);
			handleValidationErrors<ICreateEmpleadoSchema>(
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
					{isLoading ? (
						<Loader />
					) : dependencias && dependencias.length > 0 ? (
						<Stack gap={2}>
							<Controller
								name='dependencia_id'
								control={control}
								render={() => (
									<Select
										maxDropdownHeight={380}
										label='Dependencia'
										data={dependencias.map((d) => d.nombre)}
										onChange={(value) => {
											const dependencia = dependencias.find((d) => d.nombre === value);
											if (dependencia) {
												setValue('dependencia_id', dependencia.id);
											} else {
												setValue('dependencia_id', undefined);
											}
										}}
										error={errors.dependencia_id?.message}
									/>
								)}
							/>
							<Text c='dimmed' size='xs'>
								Para deseleccionar, clickee nuevamente la opcion elegida
							</Text>
						</Stack>
					) : (
						'No hay dependencias para asignar'
					)}
				</Stack>
				<Button type='submit' fullWidth mt='sm'>
					{isPending ? (
						<>
							<Loader color='white' size={25} mr={8} />
							Agregando empleado
						</>
					) : (
						'Agregar empleado'
					)}
				</Button>
			</Fieldset>
		</form>
	);
};
