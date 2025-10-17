import { ActionIcon, Flex, Tooltip } from '@mantine/core';
import { ArrowCounterClockwiseIcon, EyeIcon } from '@phosphor-icons/react';
import type { EmpleadoListDTO } from '../../../../interfaces/empleados/get-empleados';
import { modals } from '@mantine/modals';
import { ModalEmpleado } from '../ModalEmpleado/ModalEmpleado';
import { ToggleAltaBaja } from '../ToggleAltaBaja/ToggleAltaBaja';
import { TanstackDataTable } from '../../../../components/TanstackDataTable/TanstackDataTable';
import { createColumnHelper } from '@tanstack/react-table';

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

		columnHelper.accessor('deleted_at', {
			header: 'Baja',
			cell: (info) => {
				const value = info.getValue() as string;
				const fecha = new Date(value);
				return fecha ? fecha.toLocaleDateString() : '';
			},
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

						<Tooltip label={'Reactivar'} position='top-start'>
							<ActionIcon
								variant='filled'
								color={'gray'}
								onClick={() => openToggleAltaBajaModal(empleado)}
							>
								<ArrowCounterClockwiseIcon size='1.2rem' />
							</ActionIcon>
						</Tooltip>
					</Flex>
				);
			},
		}),
	];

	return <TanstackDataTable data={records} columns={columns} />;
};
