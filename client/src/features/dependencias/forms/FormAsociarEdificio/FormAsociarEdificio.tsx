import { joiResolver } from '@hookform/resolvers/joi';
import { Alert, Button, Fieldset, Flex, Loader, Select, Stack, Text } from '@mantine/core';
import { Controller, useForm, type SubmitHandler } from 'react-hook-form';
import { handleValidationErrors } from '../../../../utils/handleValidationErrors';

import type { AxiosError } from 'axios';
import type { ApiResponse } from '../../../../interfaces/api-response';
import { useDependencia } from '../../../../hooks/useDependencias';
import { InfoIcon } from '@phosphor-icons/react';
import { useEdificio } from '../../../../hooks/useEdificio';
import {
	asociarEdificioSchema,
	type IAsociarEdificioSchema,
} from '../../../../schemas/create-dependencia';
import type { DependenciaListDTO } from '../../../../interfaces/dependencias/get-dependencias';

interface ModalFormAsociarEdificioProps {
	dependencia: DependenciaListDTO;
}

export const FormAsociarEdificio = ({ dependencia }: ModalFormAsociarEdificioProps) => {
	const { useAsociarEdificioMutation } = useDependencia();
	const { mutateAsync, isPending, isSuccess } = useAsociarEdificioMutation();

	const { useGetEdificios } = useEdificio();
	const { data: edificios, isFetching } = useGetEdificios();

	const {
		control,
		handleSubmit,
		setValue,
		setError,
		watch,
		formState: { errors, isDirty },
	} = useForm<IAsociarEdificioSchema>({
		resolver: joiResolver(asociarEdificioSchema),
		defaultValues: {
			id: dependencia.id,
			edificio_id: dependencia.edificio?.id ?? null,
		},
	});

	const onSubmit: SubmitHandler<IAsociarEdificioSchema> = async (data) => {
		try {
			await mutateAsync(data);
		} catch (error) {
			handleValidationErrors<IAsociarEdificioSchema>(
				error as AxiosError<ApiResponse<null>>,
				setError
			);
		}
	};

	const selectedEdificioId = watch('edificio_id');
	const selectedEdificioName = edificios?.find((d) => d.id === selectedEdificioId)?.nombre ?? null;

	return (
		<form onSubmit={handleSubmit(onSubmit)}>
			<Fieldset variant='unstyled' disabled={isPending || isSuccess}>
				<Stack gap={'md'}>
					{isFetching ? (
						<Loader />
					) : edificios && edificios.length > 0 ? (
						<Stack gap={2}>
							<Controller
								name='edificio_id'
								control={control}
								render={() => (
									<Select
										maxDropdownHeight={380}
										label='Edificio'
										data={edificios.map((e) => ({
											value: e.nombre,
											label: e.nombre,
											disabled: !!e.deleted_at,
										}))}
										value={selectedEdificioName}
										onChange={(value) => {
											const edificio = edificios.find((d) => d.nombre === value);
											if (edificio) {
												setValue('edificio_id', edificio.id, {
													shouldDirty: true,
													shouldValidate: true,
												});
											} else {
												setValue('edificio_id', null, {
													shouldDirty: true,
													shouldValidate: true,
												});
											}
										}}
										error={errors.edificio_id?.message}
										clearable
									/>
								)}
							/>
							<Text c='dimmed' size='sm'>
								Edificios dados de baja no podrán ser seleccionados, pero si eliminados
							</Text>
						</Stack>
					) : (
						'No hay edificios para asignar'
					)}
					{isDirty ? (
						<Alert variant='light' color='orange' icon={<InfoIcon />}>
							{dependencia.edificio === null ? (
								<>
									Va a asociar la dependencia {dependencia.nombre} al edificio
									<span style={{ fontWeight: 600 }}> "{selectedEdificioName}"</span>
								</>
							) : (
								<>
									Va a mover la dependencia {dependencia.nombre} del edificio{' '}
									<span style={{ fontWeight: 600 }}>"{dependencia.edificio?.nombre}"</span> a{' '}
									<span style={{ fontWeight: 600 }}>
										{selectedEdificioName ? `"${selectedEdificioName}"` : 'ningun edificio'}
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
							Asociando edificio
						</>
					) : (
						'Asociar edificio'
					)}
				</Button>
			</Fieldset>
		</form>
	);
};
