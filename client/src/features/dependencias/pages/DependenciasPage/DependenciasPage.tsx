import { Button, Center, Divider, Loader, Stack, Title } from '@mantine/core';
import { modals } from '@mantine/modals';
import { UserPlusIcon } from '@phosphor-icons/react';
import { useEmpleado } from '../../../../hooks/useEmpleado';
import { useDependencia } from '../../../../hooks/useDependencias';
import { EmpleadosActivosTable } from '../../../empleado/components/EmpleadosActivosTable/EmpleadosActivosTable';
import { EmpleadosBajaTable } from '../../../empleado/components/EmpleadosBajaTable/EmpleadosBajaTable';
import { DependenciasActivasTable } from '../../components/DependenciasActivasTable/DependenciasActivasTable';
import { FormCreateDependencia } from '../../forms/FormCreateDependencia/FormCreateDependencia';
import { DependenciasBajaTable } from '../../components/DependenciasBajaTable/DependenciasBajaTable';

export const DependenciasPage = () => {
	const { useGetDependencias } = useDependencia();

	const { data, isFetching } = useGetDependencias();

	const openCreateDependenciaModal = () =>
		modals.open({
			modalId: 'form-create-dependencia',
			title: `Agregar dependencia`,
			children: <FormCreateDependencia />,
		});

	if (isFetching) {
		return (
			<Center style={{ minHeight: '90vh' }}>
				<Loader size='lg' />
			</Center>
		);
	}

	const dependenciasActivos = (data || []).filter((dependencia) => dependencia.deleted_at === null);
	const dependenciasBaja = (data || []).filter((dependencia) => dependencia.deleted_at !== null);

	return (
		<Stack gap={16} align='flex-start'>
			<Title order={2} style={{ marginBottom: 0 }}>
				Dependencias
			</Title>
			<Button
				leftSection={<UserPlusIcon size={'24px'} />}
				onClick={() => openCreateDependenciaModal()}
			>
				Agregar dependencia
			</Button>

			<Stack gap={8} w={'100%'}>
				<Title order={4}>Dependencias Activas</Title>
				<div style={{ width: '100%' }}>
					<DependenciasActivasTable records={dependenciasActivos} />
				</div>
			</Stack>
			<Divider my='md' style={{ width: '100%' }} />
			<Stack gap={8} w={'100%'}>
				<Title order={4}>Dependencias Dadas de Baja</Title>
				<div style={{ width: '100%' }}>
					<DependenciasBajaTable records={dependenciasBaja} />
				</div>
			</Stack>
		</Stack>
	);
};
