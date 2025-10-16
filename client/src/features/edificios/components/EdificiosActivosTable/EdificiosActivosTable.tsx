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
import { FormUpdateEdificio } from '../../forms/FormUpdateEdificio/FormUpdateEdificio';
import { ToggleAltaBajaEdificio } from '../ToggleAltaBajaEdificio/ToggleAltaBajaEdificio';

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
	return (
		<CustomDataTable
			records={records}
			noRecordsText='No se encontraron edificios'
			columns={[
				{ accessor: 'id', hidden: true },
				{ accessor: 'nombre' },
				{ accessor: 'calle' },
				{ accessor: 'numero' },
				{ accessor: 'piso' },
				{
					accessor: 'created_at',
					title: 'Alta',
					render: (edificio) => new Date(edificio.created_at).toLocaleDateString(),
				},
				{
					accessor: 'acciones',
					width: 200,
					render: (edificio) => {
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
				},
			]}
		/>
	);
};
