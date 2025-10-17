import { DataTable } from 'mantine-datatable';
import { ActionIcon, Flex, Tooltip } from '@mantine/core';
import {
	ArrowCounterClockwiseIcon,
	EyeIcon,
	PencilIcon,
	SwapIcon,
	TrashIcon,
} from '@phosphor-icons/react';
import { modals } from '@mantine/modals';
import type { EdificioListDTO } from '../../../../interfaces/edificios/get-edificios';
import { CustomDataTable } from '../../../../components/CustomDataTable/CustomDataTable';
import { ModalEdificio } from '../ModalEdificio/ModalEdificio';
import { ToggleAltaBajaEdificio } from '../ToggleAltaBajaEdificio/ToggleAltaBajaEdificio';
import { TanstackDataTable } from '../../../../components/TanstackDataTable/TanstackDataTable';
import { createColumnHelper } from '@tanstack/react-table';

interface EdificioTableProps {
	records: EdificioListDTO[];
}

export const EdificiosBajaTable = ({ records }: EdificioTableProps) => {
	const openEdificioModal = (edificio: EdificioListDTO) =>
		modals.open({
			title: `Información de ${edificio.nombre}`,
			children: <ModalEdificio edificio={edificio} />,
			size: 'xl',
		});
	const openToggleAltaBajaModal = (edificio: EdificioListDTO) =>
		modals.open({
			modalId: 'toggle-edificio',
			title: edificio.deleted_at === null ? 'Dar de baja' : 'Reactivar',
			closeOnClickOutside: false,
			children: <ToggleAltaBajaEdificio edificio={edificio} />,
		});

	const columnHelper = createColumnHelper<EdificioListDTO>();

	const columns = [
		columnHelper.accessor('id', {
			header: 'ID',
		}),
		columnHelper.accessor('nombre', {
			header: 'Nombre',
		}),
		columnHelper.accessor('calle', {
			header: 'Calle',
		}),
		columnHelper.accessor('numero', {
			header: 'Número',
		}),
		columnHelper.accessor('piso', {
			header: 'Piso',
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
				const edificio = row.original;
				return (
					<Flex gap={8}>
						<Tooltip label='Ver' withArrow position='top-start'>
							<ActionIcon variant='filled' onClick={() => openEdificioModal(edificio)}>
								<EyeIcon size='1.2rem' />
							</ActionIcon>
						</Tooltip>
						<Tooltip label={'Reactivar'} position='top-start'>
							<ActionIcon
								variant='filled'
								color={'gray'}
								onClick={() => openToggleAltaBajaModal(edificio)}
							>
								<TrashIcon size='1.2rem' />
							</ActionIcon>
						</Tooltip>
					</Flex>
				);
			},
		}),
	];

	return <TanstackDataTable columns={columns} data={records} />;
};
