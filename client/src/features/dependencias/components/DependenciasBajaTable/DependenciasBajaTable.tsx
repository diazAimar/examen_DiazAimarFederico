import { DataTable } from 'mantine-datatable';
import { ActionIcon, Flex, Tooltip } from '@mantine/core';
import {
	ArrowCounterClockwiseIcon,
	EyeIcon,
	PencilIcon,
	SwapIcon,
	TrashIcon,
} from '@phosphor-icons/react';
import type { DependenciaListDTO } from '../../../../interfaces/dependencias/get-dependencias';
import { modals } from '@mantine/modals';
import { ModalDependencia } from '../ModalDependencia/ModalDependencia';
import { ToggleAltaBaja } from '../ToggleAltaBajaDependencia/ToggleAltaBajaDependencia';
import { TanstackDataTable } from '../../../../components/TanstackDataTable/TanstackDataTable';
import { createColumnHelper } from '@tanstack/react-table';

interface DependenciaTableProps {
	records: DependenciaListDTO[];
}

export const DependenciasBajaTable = ({ records }: DependenciaTableProps) => {
	const openDependenciaModal = (dependencia: DependenciaListDTO) =>
		modals.open({
			title: `Información de ${dependencia.nombre}`,
			children: <ModalDependencia dependencia={dependencia} />,
			size: 'xl',
		});

	const openToggleAltaBajaModal = (dependencia: DependenciaListDTO) =>
		modals.open({
			modalId: 'toggle-dependencia',
			title: dependencia.deleted_at === null ? 'Dar de baja' : 'Reactivar',
			closeOnClickOutside: false,
			children: <ToggleAltaBaja dependencia={dependencia} />,
		});

	const columnHelper = createColumnHelper<DependenciaListDTO>();

	const columns = [
		columnHelper.accessor('id', {
			header: 'ID',
		}),
		columnHelper.accessor('nombre', {
			header: 'Nombre',
		}),
		columnHelper.accessor('numero_de_oficina', {
			header: 'Número de oficina',
		}),
		columnHelper.accessor('edificio.nombre', {
			header: 'Edificio',
		}),
		columnHelper.accessor('deleted_at', {
			header: 'Baja',
			cell: (info) => {
				const value = info.getValue() as string;
				const fecha = new Date(value);
				return fecha ? fecha.toLocaleDateString() : '';
			},
			enableSorting: false,
			enableColumnFilter: false,
		}),
		columnHelper.display({
			id: 'acciones',
			header: 'Acciones',
			size: 200,
			cell: ({ row }) => {
				const dependencia = row.original;
				return (
					<Flex gap={8}>
						<Tooltip label='Ver' withArrow position='top-start'>
							<ActionIcon variant='filled' onClick={() => openDependenciaModal(dependencia)}>
								<EyeIcon size='1.2rem' />
							</ActionIcon>
						</Tooltip>

						<Tooltip label={'Reactivar'} position='top-start'>
							<ActionIcon
								variant='filled'
								color='gray'
								onClick={() => openToggleAltaBajaModal(dependencia)}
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
