import { Button, Center, Divider, Loader, Stack, Title } from '@mantine/core';
import { modals } from '@mantine/modals';
import { UserPlusIcon } from '@phosphor-icons/react';
import { useEdificio } from '../../../../hooks/useEdificio';
import { EdificiosActivosTable } from '../../components/EdificiosActivosTable/EdificiosActivosTable';
import { FormCreateEdificio } from '../../forms/FormCreateEdificio/FormCreateEdificio';
import { EdificiosBajaTable } from '../../components/EdificiosBajaTable/EdificiosBajaTable';

export const EdificiosPage = () => {
	const { useGetEdificios } = useEdificio();

	const { data, isFetching } = useGetEdificios();

	const openCreateEdificioModal = () =>
		modals.open({
			modalId: 'form-create-edificio',
			title: `Agregar edificio`,
			children: <FormCreateEdificio />,
		});

	if (isFetching) {
		return (
			<Center style={{ minHeight: '90vh' }}>
				<Loader size='lg' />
			</Center>
		);
	}

	const edificiosActivos = (data || []).filter((edificio) => edificio.deleted_at === null);
	const edificiosBaja = (data || []).filter((edificio) => edificio.deleted_at !== null);

	return (
		<Stack gap={16} align='flex-start'>
			<Title order={2} style={{ marginBottom: 0 }}>
				Edificios
			</Title>
			<Button
				leftSection={<UserPlusIcon size={'24px'} />}
				onClick={() => openCreateEdificioModal()}
			>
				Agregar edificio
			</Button>

			<Stack gap={8} w={'100%'}>
				<Title order={4}>Edificios Activos</Title>
				<div style={{ width: '100%' }}>
					<EdificiosActivosTable records={edificiosActivos} />
				</div>
			</Stack>
			<Divider my='md' style={{ width: '100%' }} />
			<Stack gap={8} w={'100%'}>
				<Title order={4}>Edificios Dados de Baja</Title>
				<div style={{ width: '100%' }}>
					<EdificiosBajaTable records={edificiosBaja} />
				</div>
			</Stack>
		</Stack>
	);
};
