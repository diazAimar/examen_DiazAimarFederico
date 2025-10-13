import { useEmpleado } from '../../../../hooks/useEmpleado';
import { UserPlusIcon } from '@phosphor-icons/react';
import { EmpleadosTable } from '../../components/EmpleadosTable/EmpleadosTable';
import { Button, Center, Flex, Loader, Title } from '@mantine/core';

export const EmpleadosPage = () => {
	const { useGetEmpleadosQuery } = useEmpleado();

	const { data, isLoading } = useGetEmpleadosQuery();

	if (isLoading) {
		return (
			<Center style={{ minHeight: '90vh' }}>
				<Loader size='lg' />
			</Center>
		);
	}

	return (
		<Flex gap={16} direction='column' align='flex-start'>
			<Title order={2} style={{ marginBottom: 0 }}>
				Empleados
			</Title>
			<Button leftSection={<UserPlusIcon size={'24px'} />}>Agregar empleado</Button>
			<div style={{ width: '100%' }}>
				<EmpleadosTable data={data || []} />
			</div>
		</Flex>
	);
};
