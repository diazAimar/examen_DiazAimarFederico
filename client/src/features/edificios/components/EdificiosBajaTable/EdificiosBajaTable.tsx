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
	return (
		<CustomDataTable
			records={records}
			noRecordsText='No se encontraron empleados'
			columns={[
				{ accessor: 'id', hidden: true },
				{ accessor: 'nombre' },
				{ accessor: 'calle' },
				{ accessor: 'numero' },
				{ accessor: 'piso' },
				{
					accessor: 'created_at',
					title: 'Alta',
					render: (empleado) => new Date(empleado.created_at).toLocaleDateString(),
				},
				{
					accessor: 'acciones',
					width: 200,
					render: (empleado) => {
						return (
							<Flex gap={8}>
								<Tooltip label='Ver' withArrow position='top-start'>
									<ActionIcon variant='filled' onClick={() => openEdificioModal(empleado)}>
										<EyeIcon size='1.2rem' />
									</ActionIcon>
								</Tooltip>

								<Tooltip label='Reactivar' position='top-start'>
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
