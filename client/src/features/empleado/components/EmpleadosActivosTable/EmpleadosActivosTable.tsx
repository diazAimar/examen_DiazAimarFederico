import { ActionIcon, Flex, Tooltip } from '@mantine/core';
import { EyeIcon, PencilIcon, SwapIcon, TrashIcon } from '@phosphor-icons/react';
import type { EmpleadoListDTO } from '../../../../interfaces/empleados/get-empleados';
import { modals } from '@mantine/modals';
import { ModalEmpleado } from '../ModalEmpleado/ModalEmpleado';
import { FormUpdateEmpleado } from '../../forms/FormUpdateEmpleado/FormUpdateEmpleado';
import { FormAsociarDependencia } from '../../forms/FormAsociarDependencia/FormAsociarDependencia';
import { ToggleAltaBaja } from '../ToggleAltaBaja/ToggleAltaBaja';
import { createColumnHelper } from '@tanstack/react-table';
import { TanstackDataTable } from '../../../../components/TanstackDataTable/TanstackDataTable';

interface EmpleadoTableProps {
	records: EmpleadoListDTO[];
}

export const EmpleadosActivosTable = ({ records }: EmpleadoTableProps) => {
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

	const columnHelper = createColumnHelper<EmpleadoListDTO>();

	const columns = [
		columnHelper.accessor('id', {
			header: 'ID',
		}),

		columnHelper.accessor('nombre', {
			header: 'Nombre',
		}),

		columnHelper.accessor('apellido', {
			header: 'Apellido',
		}),

		columnHelper.accessor('dni', {
			header: 'DNI',
		}),

		columnHelper.accessor('legajo', {
			header: 'Legajo',
		}),

		columnHelper.accessor((row) => row.dependencia?.nombre, {
			id: 'dependencia',
			header: 'Dependencia',
			cell: (info) => info.getValue() ?? '',
		}),

		columnHelper.accessor('created_at', {
			header: 'Alta',
			cell: (info) => new Date(info.getValue()).toLocaleDateString(),
			enableColumnFilter: false,
			enableSorting: false,
		}),

		columnHelper.display({
			id: 'acciones',
			header: 'Acciones',
			size: 200,
			cell: ({ row }) => {
				const empleado = row.original;
				return (
					<Flex gap={8}>
						<Tooltip label='Ver' withArrow position='top-start'>
							<ActionIcon variant='filled' onClick={() => openEmpleadoModal(empleado)}>
								<EyeIcon size='1.2rem' />
							</ActionIcon>
						</Tooltip>

						<Tooltip label='Editar' withArrow position='top-start'>
							<ActionIcon
								variant='filled'
								color='yellow'
								onClick={() => openUpdateEmpleadoModal(empleado)}
							>
								<PencilIcon size='1.2rem' />
							</ActionIcon>
						</Tooltip>
						<Tooltip label='Asociar Dependencia' position='top-start'>
							<ActionIcon
								variant='filled'
								color='orange'
								onClick={() => openAsociarDependenciaModal(empleado)}
							>
								<SwapIcon size='1.2rem' />
							</ActionIcon>
						</Tooltip>

						<Tooltip label={'Dar de baja'} position='top-start'>
							<ActionIcon
								variant='filled'
								color={'red'}
								onClick={() => openToggleAltaBajaModal(empleado)}
							>
								<TrashIcon size='1.2rem' />
							</ActionIcon>
						</Tooltip>
					</Flex>
				);
			},
		}),
	];

	return <TanstackDataTable data={records} columns={columns} />;
};
