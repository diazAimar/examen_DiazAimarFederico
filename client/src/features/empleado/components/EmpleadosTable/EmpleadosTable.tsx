import { DataTable } from 'mantine-datatable';
import { ActionIcon, Flex, Tooltip } from '@mantine/core';
import {
	ArrowCounterClockwiseIcon,
	EyeIcon,
	PencilIcon,
	SwapIcon,
	TrashIcon,
} from '@phosphor-icons/react';
import type { EmpleadoListDTO } from '../../../../interfaces/empleados/get-empleados';
import { modals } from '@mantine/modals';
import { ModalEmpleado } from '../ModalEmpleado/ModalEmpleado';
import { FormUpdateEmpleado } from '../../forms/FormUpdateEmpleado/FormUpdateEmpleado';
import { FormAsociarDependencia } from '../../forms/FormAsociarDependencia/FormAsociarDependencia';
import { ToggleAltaBaja } from '../ToggleAltaBaja/ToggleAltaBaja';

interface EmpleadoTableProps {
	data: EmpleadoListDTO[];
}

export const EmpleadosTable = ({ data }: EmpleadoTableProps) => {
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
			title: empleado.deleted_at === null ? "Dar de baja" : "Reactivar",
			closeOnClickOutside: false,
			children: <ToggleAltaBaja empleado={empleado} />,
		});

	return (
		<DataTable
			records={data}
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
					accessor: 'created_at',
					title: 'Alta',
					render: (empleado) => new Date(empleado.created_at).toLocaleDateString(),
				},
				{
					accessor: 'acciones',
					width: 200,
					render: (empleado) => {
						const empleadoActivo = empleado.deleted_at === null;
						return (
							<Flex gap={8}>
								<Tooltip label='Ver' withArrow position='top-start'>
									<ActionIcon variant='filled' onClick={() => openEmpleadoModal(empleado)}>
										<EyeIcon size='1.2rem' />
									</ActionIcon>
								</Tooltip>
								{empleadoActivo ? (
									<Tooltip label={`Editar`} withArrow position='top-start'>
										<ActionIcon
											variant='filled'
											color='yellow'
											onClick={() => openUpdateEmpleadoModal(empleado)}
										>
											<PencilIcon size='1.2rem' />
										</ActionIcon>
									</Tooltip>
								) : null}
								{empleadoActivo ? (
									<Tooltip label={`Asociar Dependencia`} position='top-start'>
										<ActionIcon
											variant='filled'
											color='orange'
											onClick={() => openAsociarDependenciaModal(empleado)}
										>
											<SwapIcon size='1.2rem' />
										</ActionIcon>
									</Tooltip>
								) : null}
								<Tooltip label={empleadoActivo ? 'Dar de baja' : 'Reactivar'} position='top-start'>
									<ActionIcon
										variant='filled'
										color={empleadoActivo ? 'red' : 'gray'}
										onClick={() => openToggleAltaBajaModal(empleado)}
									>
										{empleadoActivo ? (
											<TrashIcon size='1.2rem' />
										) : (
											<ArrowCounterClockwiseIcon size='1.2rem' />
										)}
									</ActionIcon>
								</Tooltip>
							</Flex>
						);
					},
				},
			]}
			rowBackgroundColor={({ deleted_at }) => {
				if (deleted_at !== null) {
					return { dark: '#232b25', light: '#2f2f2f' };
				}
			}}
		/>
	);
};
