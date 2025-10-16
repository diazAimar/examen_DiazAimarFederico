import { joiResolver } from '@hookform/resolvers/joi';
import { Alert, Button, Fieldset, Flex, Loader, Select, Stack, Text } from '@mantine/core';
import { Controller, useForm, type SubmitHandler } from 'react-hook-form';
import { handleValidationErrors } from '../../../../utils/handleValidationErrors';

import type { AxiosError } from 'axios';
import { useEmpleado } from '../../../../hooks/useEmpleado';
import type { ApiResponse } from '../../../../interfaces/api-response';
import { useDependencia } from '../../../../hooks/useDependencias';
import type { EmpleadoListDTO } from '../../../../interfaces/empleados/get-empleados';
import {
	asociarDependenciaSchema,
	type IAsociarDependenciaSchema,
} from '../../../../schemas/asociar-dependencia';
import { InfoIcon } from '@phosphor-icons/react';

interface ModalFormUpdateEmpleadoProps {
	empleado: EmpleadoListDTO;
}

export const FormAsociarDependencia = ({ empleado }: ModalFormUpdateEmpleadoProps) => {
	const { useAsociarDependenciaMutation } = useEmpleado();
	const { mutateAsync, isPending, isSuccess } = useAsociarDependenciaMutation();

	const { useGetDependencias } = useDependencia();
	const { data: dependencias, isFetching } = useGetDependencias();

	const {
		control,
		handleSubmit,
		setValue,
		setError,
		watch,
		formState: { errors, isDirty },
	} = useForm<IAsociarDependenciaSchema>({
		resolver: joiResolver(asociarDependenciaSchema),
		defaultValues: {
			id: empleado.id,
			dependencia_id: empleado.dependencia?.id ?? null,
		},
	});

	const onSubmit: SubmitHandler<IAsociarDependenciaSchema> = async (data) => {
		try {
			await mutateAsync(data);
		} catch (error) {
			handleValidationErrors<IAsociarDependenciaSchema>(
				error as AxiosError<ApiResponse<null>>,
				setError
			);
		}
	};

	const selectedDependenciaId = watch('dependencia_id');
	const selectedDependenciaName =
		dependencias?.find((d) => d.id === selectedDependenciaId)?.nombre ?? null;

	return (
		<form onSubmit={handleSubmit(onSubmit)}>
			<Fieldset variant='unstyled' disabled={isPending || isSuccess}>
				<Stack gap={'md'}>
					{isFetching ? (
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
										data={dependencias.map((d) => ({
											value: d.nombre,
											label: d.nombre,
											disabled: !!d.deleted_at,
										}))}
										value={selectedDependenciaName}
										onChange={(value) => {
											const dependencia = dependencias.find((d) => d.nombre === value);
											if (dependencia) {
												setValue('dependencia_id', dependencia.id, {
													shouldDirty: true,
													shouldValidate: true,
												});
											} else {
												setValue('dependencia_id', null, {
													shouldDirty: true,
													shouldValidate: true,
												});
											}
										}}
										error={errors.dependencia_id?.message}
										clearable
									/>
								)}
							/>
							<Text c='dimmed' size='sm'>
								Dependencias dadas de baja no podrán ser seleccionadas, pero si eliminadas
							</Text>
						</Stack>
					) : (
						'No hay dependencias para asignar'
					)}
					{isDirty ? (
						<Alert variant='light' color='orange' icon={<InfoIcon />}>
							{empleado.dependencia === null ? (
								<>
									Va a asociar al empleado {empleado.nombre} {empleado.apellido} a la dependencia{' '}
									<span style={{ fontWeight: 600 }}>"{selectedDependenciaName}"</span>
								</>
							) : (
								<>
									Va a mover al empleado {empleado.nombre} {empleado.apellido} de la dependencia{' '}
									<span style={{ fontWeight: 600 }}>"{empleado.dependencia?.nombre}"</span> a{' '}
									<span style={{ fontWeight: 600 }}>
										{selectedDependenciaName
											? `"${selectedDependenciaName}"`
											: 'ninguna dependencia'}
									</span>
								</>
							)}
						</Alert>
					) : null}
				</Stack>
				<Button type='submit' fullWidth mt='sm' disabled={!isDirty}>
					{isPending ? (
						<>
							<Loader color='white' size={25} mr={8} />
							Asociando dependencia
						</>
					) : (
						'Asociar dependencia'
					)}
				</Button>
			</Fieldset>
		</form>
	);
};
