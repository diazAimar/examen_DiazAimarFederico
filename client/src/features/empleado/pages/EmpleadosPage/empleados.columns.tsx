import { ActionIcon, Flex, Tooltip } from '@mantine/core';
import {
	ArrowCounterClockwiseIcon,
	EyeIcon,
	PencilIcon,
	SwapIcon,
	TrashIcon,
} from '@phosphor-icons/react';
import type { DataTableColumn } from 'mantine-datatable';
import type { EmpleadoListDTO } from '../../../../interfaces/empleados/get-empleados';

interface ColumnActions {
	openEmpleadoModal: (empleado: EmpleadoListDTO) => void;
	openUpdateEmpleadoModal: (empleado: EmpleadoListDTO) => void;
	openAsociarDependenciaModal: (empleado: EmpleadoListDTO) => void;
	openToggleAltaBajaModal: (empleado: EmpleadoListDTO) => void;
}

export const getEmpleadosColumns = (actions: ColumnActions): DataTableColumn<EmpleadoListDTO>[] => [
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
						<ActionIcon variant='filled' onClick={() => actions.openEmpleadoModal(empleado)}>
							<EyeIcon size='1.2rem' />
						</ActionIcon>
					</Tooltip>
					{empleadoActivo ? (
						<Tooltip label='Editar' withArrow position='top-start'>
							<ActionIcon
								variant='filled'
								color='yellow'
								onClick={() => actions.openUpdateEmpleadoModal(empleado)}
							>
								<PencilIcon size='1.2rem' />
							</ActionIcon>
						</Tooltip>
					) : null}
					{empleadoActivo ? (
						<Tooltip label='Asociar Dependencia' position='top-start'>
							<ActionIcon
								variant='filled'
								color='orange'
								onClick={() => actions.openAsociarDependenciaModal(empleado)}
							>
								<SwapIcon size='1.2rem' />
							</ActionIcon>
						</Tooltip>
					) : null}
					<Tooltip label={empleadoActivo ? 'Dar de baja' : 'Reactivar'} position='top-start'>
						<ActionIcon
							variant='filled'
							color={empleadoActivo ? 'red' : 'gray'}
							onClick={() => actions.openToggleAltaBajaModal(empleado)}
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
];
