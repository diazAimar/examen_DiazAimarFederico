import { Button, Center, Divider, Loader, Stack, Title } from '@mantine/core';
import { modals } from '@mantine/modals';
import { UserPlusIcon } from '@phosphor-icons/react';
import { useEmpleado } from '../../../../hooks/useEmpleado';
import { FormCreateEmpleado } from '../../forms/FormCreateEmpleado/FormCreateEmpleado';
import { EmpleadosActivosTable } from '../../components/EmpleadosActivosTable/EmpleadosActivosTable';
import { EmpleadosBajaTable } from '../../components/EmpleadosBajaTable/EmpleadosBajaTable';

export const EmpleadosPage = () => {
	const { useGetEmpleadosQuery } = useEmpleado();

	const { data, isFetching } = useGetEmpleadosQuery();

	const openCreateEmpleadoModal = () =>
		modals.open({
			modalId: 'form-create-empleado',
			title: `Agregar empleado`,
			children: <FormCreateEmpleado />,
		});

	if (isFetching) {
		return (
			<Center style={{ minHeight: '90vh' }}>
				<Loader size='lg' />
			</Center>
		);
	}

	const empleadosActivos = (data || []).filter((empleado) => empleado.deleted_at === null);
	const empleadosBaja = (data || []).filter((empleado) => empleado.deleted_at !== null);

	return (
		<Stack gap={16} align='flex-start'>
			<Title order={2} style={{ marginBottom: 0 }}>
				Empleados
			</Title>
			<Button
				leftSection={<UserPlusIcon size={'24px'} />}
				onClick={() => openCreateEmpleadoModal()}
			>
				Agregar empleado
			</Button>

			<Stack gap={8} w={'100%'}>
				<Title order={4}>Empleados Activos</Title>
				<div style={{ width: '100%' }}>
					<EmpleadosActivosTable records={empleadosActivos} />
				</div>
			</Stack>
			<Divider my='md' style={{ width: '100%' }} />
			<Stack gap={8} w={'100%'}>
				<Title order={4}>Empleados Dados de Baja</Title>
				<div style={{ width: '100%' }}>
					<EmpleadosBajaTable records={empleadosBaja} />
				</div>
			</Stack>
		</Stack>
	);
};
