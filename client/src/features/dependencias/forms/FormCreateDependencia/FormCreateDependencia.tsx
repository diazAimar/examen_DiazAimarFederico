import { joiResolver } from '@hookform/resolvers/joi';
import {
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
import type { AxiosError } from 'axios';
import type { ApiResponse } from '../../../../interfaces/api-response';
import { useDependencia } from '../../../../hooks/useDependencias';
import { useEdificio } from '../../../../hooks/useEdificio';
import {
	createDependenciaSchema,
	type ICreateDependenciaSchema,
} from '../../../../schemas/create-dependencia';

export const FormCreateDependencia = () => {
	const { useCreateDependenciaMutation } = useDependencia();
	const { mutateAsync, isPending, isSuccess } = useCreateDependenciaMutation();

	const { useGetEdificios } = useEdificio();
	const { data: edificios, isFetching } = useGetEdificios();

	const {
		control,
		handleSubmit,
		setValue,
		setError,
		formState: { errors },
	} = useForm<ICreateDependenciaSchema>({
		resolver: joiResolver(createDependenciaSchema),
		defaultValues: {
			nombre: '',
			numero_de_oficina: undefined,
			edificio_id: undefined,
		},
	});

	const onSubmit: SubmitHandler<ICreateDependenciaSchema> = async (data) => {
		try {
			await mutateAsync(data);
		} catch (error) {
			handleValidationErrors<ICreateDependenciaSchema>(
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
								allowNegative={false}
								label='Número de Oficina'
								{...field}
								error={errors.numero_de_oficina?.message}
							/>
						)}
					/>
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
										onChange={(value) => {
											const edificio = edificios.find((e) => e.nombre === value);
											if (edificio) {
												setValue('edificio_id', edificio.id);
											} else {
												setValue('edificio_id', undefined);
											}
										}}
										error={errors.edificio_id?.message}
										clearable
									/>
								)}
							/>
						</Stack>
					) : (
						'No hay edificios para asignar'
					)}{' '}
					<Text c='dimmed' size='sm'>
						Edificios dados de baja no podrán ser seleccionados
					</Text>
				</Stack>
				<Button type='submit' fullWidth mt='sm'>
					{isPending ? (
						<>
							<Loader color='white' size={25} mr={8} />
							Agregando dependencia
						</>
					) : (
						'Agregar dependencia'
					)}
				</Button>
			</Fieldset>
		</form>
	);
};
