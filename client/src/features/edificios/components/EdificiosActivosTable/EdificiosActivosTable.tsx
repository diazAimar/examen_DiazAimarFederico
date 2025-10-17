import { ActionIcon, Flex, Tooltip } from '@mantine/core';
import { EyeIcon, PencilIcon, TrashIcon } from '@phosphor-icons/react';
import { modals } from '@mantine/modals';
import type { EdificioListDTO } from '../../../../interfaces/edificios/get-edificios';
import { ModalEdificio } from '../ModalEdificio/ModalEdificio';
import { FormUpdateEdificio } from '../../forms/FormUpdateEdificio/FormUpdateEdificio';
import { ToggleAltaBajaEdificio } from '../ToggleAltaBajaEdificio/ToggleAltaBajaEdificio';
import { createColumnHelper } from '@tanstack/react-table';
import { TanstackDataTable } from '../../../../components/TanstackDataTable/TanstackDataTable';

interface EdificioTableProps {
	records: EdificioListDTO[];
}

export const EdificiosActivosTable = ({ records }: EdificioTableProps) => {
	const openEdificioModal = (edificio: EdificioListDTO) =>
		modals.open({
			title: `Información de ${edificio.nombre}`,
			children: <ModalEdificio edificio={edificio} />,
			size: 'xl',
		});

	const openUpdateEdificioModal = (edificio: EdificioListDTO) =>
		modals.open({
			modalId: 'form-edit-edificio',
			title: `Editar: ${edificio.nombre}`,
			children: <FormUpdateEdificio edificio={edificio} />,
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
		columnHelper.accessor('created_at', {
			header: 'Alta',
			cell: (info) => new Date(info.getValue()).toLocaleDateString(),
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
						<Tooltip label={`Editar`} withArrow position='top-start'>
							<ActionIcon
								variant='filled'
								color='yellow'
								onClick={() => openUpdateEdificioModal(edificio)}
							>
								<PencilIcon size='1.2rem' />
							</ActionIcon>
						</Tooltip>
						<Tooltip label={'Dar de baja'} position='top-start'>
							<ActionIcon
								variant='filled'
								color={'red'}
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
