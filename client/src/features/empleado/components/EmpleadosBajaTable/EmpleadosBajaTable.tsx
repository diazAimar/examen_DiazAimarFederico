import { DataTable } from 'mantine-datatable';
import { ActionIcon, Flex, Tooltip } from '@mantine/core';
import { ArrowCounterClockwiseIcon, EyeIcon } from '@phosphor-icons/react';
import type { EmpleadoListDTO } from '../../../../interfaces/empleados/get-empleados';
import { modals } from '@mantine/modals';
import { ModalEmpleado } from '../ModalEmpleado/ModalEmpleado';
import { ToggleAltaBaja } from '../ToggleAltaBaja/ToggleAltaBaja';

interface EmpleadoTableProps {
	records: EmpleadoListDTO[];
}

export const EmpleadosBajaTable = ({ records }: EmpleadoTableProps) => {
	const openEmpleadoModal = (empleado: EmpleadoListDTO) =>
		modals.open({
			title: `Información de ${empleado.nombre} ${empleado.apellido}`,
			children: <ModalEmpleado empleado={empleado} />,
			size: 'xl',
		});

	const openToggleAltaBajaModal = (empleado: EmpleadoListDTO) =>
		modals.open({
			modalId: 'dar-de-baja-empleado',
			title: 'Reactivar',
			closeOnClickOutside: false,
			children: <ToggleAltaBaja empleado={empleado} />,
		});

	return (
		<DataTable
			records={records}
			noRecordsText='No se encontraron empleados'
			withTableBorder
			borderRadius='sm'
			minHeight={150}
			scrollAreaProps={{ type: 'always' }}
			columns={[
				{ accessor: 'id', hidden: true },
				{ accessor: 'nombre' },
				{ accessor: 'apellido' },
				{ accessor: 'dni', title: 'DNI' },
				{ accessor: 'legajo' },
				{ accessor: 'dependencia.nombre', title: 'Dependencia' },
				{
					accessor: 'deleted_at',
					title: 'Baja',
					render: (empleado) =>
						empleado.deleted_at ? new Date(empleado.deleted_at).toLocaleDateString() : '',
				},
				{
					accessor: 'acciones',
					width: 200,
					render: (empleado) => {
						return (
							<Flex gap={8}>
								<Tooltip label='Ver' withArrow position='top-start'>
									<ActionIcon variant='filled' onClick={() => openEmpleadoModal(empleado)}>
										<EyeIcon size='1.2rem' />
									</ActionIcon>
								</Tooltip>

								<Tooltip label={'Reactivar'} position='top-start'>
									<ActionIcon
										variant='filled'
										color='gray'
										onClick={() => openToggleAltaBajaModal(empleado)}
									>
										<ArrowCounterClockwiseIcon size='1.2rem' />
									</ActionIcon>
								</Tooltip>
							</Flex>
						);
					},
				},
			]}
		/>
	);
};
