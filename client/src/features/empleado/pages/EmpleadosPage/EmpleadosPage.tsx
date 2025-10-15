import { useMemo } from 'react';
import { Button, Center, Loader, Stack, Title } from '@mantine/core';
import { modals } from '@mantine/modals';
import { UserPlusIcon } from '@phosphor-icons/react';
import { useEmpleado } from '../../../../hooks/useEmpleado';
import { FormCreateEmpleado } from '../../forms/FormCreateEmpleado/FormCreateEmpleado';
import { getEmpleadosColumns } from './empleados.columns';
import { ToggleAltaBaja } from '../../components/ToggleAltaBaja/ToggleAltaBaja';
import { FormAsociarDependencia } from '../../forms/FormAsociarDependencia/FormAsociarDependencia';
import { FormUpdateEmpleado } from '../../forms/FormUpdateEmpleado/FormUpdateEmpleado';
import { ModalEmpleado } from '../../components/ModalEmpleado/ModalEmpleado';
import type { EmpleadoListDTO } from '../../../../interfaces/empleados/get-empleados';
import { CustomDataTable } from '../../../../components/CustomDataTable/CustomDataTable';

export const EmpleadosPage = () => {
	const { useGetEmpleadosQuery } = useEmpleado();

	const { data, isLoading } = useGetEmpleadosQuery();

	const openCreateEmpleadoModal = () =>
		modals.open({
			modalId: 'form-create-empleado',
			title: `Agregar empleado`,
			children: <FormCreateEmpleado />,
		});

	const openEmpleadoModal = (empleado: EmpleadoListDTO) =>
		modals.open({
			title: `Información de ${empleado.nombre} ${empleado.apellido}`,
			children: <ModalEmpleado empleado={empleado} />,
			size: 'xl',
		});

	const openUpdateEmpleadoModal = (empleado: EmpleadoListDTO) =>
		modals.open({
			modalId: 'form-edit-empleado',
			title: `Editar: ${empleado.nombre} ${empleado.apellido}`,
			children: <FormUpdateEmpleado empleado={empleado} />,
		});

	const openAsociarDependenciaModal = (empleado: EmpleadoListDTO) =>
		modals.open({
			modalId: 'form-asociar-dependencia-empleado',
			title: `Asociar dependencia`,
			children: <FormAsociarDependencia empleado={empleado} />,
		});

	const openToggleAltaBajaModal = (empleado: EmpleadoListDTO) =>
		modals.open({
			modalId: 'dar-de-baja-empleado',
			title: empleado.deleted_at === null ? 'Dar de baja' : 'Reactivar',
			closeOnClickOutside: false,
			children: <ToggleAltaBaja empleado={empleado} />,
		});

	const columns = useMemo(
		() =>
			getEmpleadosColumns({
				openEmpleadoModal,
				openUpdateEmpleadoModal,
				openAsociarDependenciaModal,
				openToggleAltaBajaModal,
			}),
		[]
	);

	if (isLoading) {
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
					<CustomDataTable columns={columns} records={empleadosActivos} />
				</div>
			</Stack>
			<Stack gap={8} w={'100%'}>
				<Title order={4}>Empleados Dados de Baja</Title>
				<div style={{ width: '100%' }}>
					<CustomDataTable columns={columns} records={empleadosBaja} />
				</div>
			</Stack>
		</Stack>
	);
};
