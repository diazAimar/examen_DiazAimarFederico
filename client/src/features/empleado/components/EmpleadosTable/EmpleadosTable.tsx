import { DataTable } from 'mantine-datatable';
import { ActionIcon, Flex, Tooltip } from '@mantine/core';
import { EyeIcon, PencilIcon, SwapIcon, TrashIcon } from '@phosphor-icons/react';
import type { EmpleadoListDTO } from '../../../../interfaces/empleados/get-empleados';
import { modals } from '@mantine/modals';
import { ModalEmpleado } from '../ModalEmpleado/ModalEmpleado';
import { FormUpdateEmpleado } from '../../forms/FormUpdateEmpleado/FormUpdateEmpleado';
import { FormAsociarDependencia } from '../../forms/FormAsociarDependencia/FormAsociarDependencia';
import { DarDeBajaEmpleado } from '../DarDeBajaEmpleado/DarDeBajaEmpleado';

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

	const openDarDeBajaModal = (empleado: EmpleadoListDTO) =>
		modals.open({
			modalId: 'dar-de-baja-empleado',
			title: `Dar de baja `,
			closeOnClickOutside: false,
			children: <DarDeBajaEmpleado empleado={empleado} />,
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
					render: (empleado) => (
						<Flex gap={8}>
							<Tooltip label='Ver' withArrow position='top-start'>
								<ActionIcon variant='filled' onClick={() => openEmpleadoModal(empleado)}>
									<EyeIcon size='1.2rem' />
								</ActionIcon>
							</Tooltip>
							<Tooltip label={`Editar`} withArrow position='top-start'>
								<ActionIcon
									variant='filled'
									color='yellow'
									onClick={() => openUpdateEmpleadoModal(empleado)}
								>
									<PencilIcon size='1.2rem' />
								</ActionIcon>
							</Tooltip>
							<Tooltip label={`Asociar Dependencia`} position='top-start'>
								<ActionIcon
									variant='filled'
									color='orange'
									onClick={() => openAsociarDependenciaModal(empleado)}
								>
									<SwapIcon size='1.2rem' />
								</ActionIcon>
							</Tooltip>
							<Tooltip label={`Dar de baja`} position='top-start'>
								<ActionIcon
									variant='filled'
									color='red'
									onClick={() => openDarDeBajaModal(empleado)}
								>
									<TrashIcon size='1.2rem' />
								</ActionIcon>
							</Tooltip>
						</Flex>
					),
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
