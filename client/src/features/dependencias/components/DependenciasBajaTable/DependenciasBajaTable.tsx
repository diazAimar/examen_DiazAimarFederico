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

	/* const openToggleAltaBajaModal = (dependencia: DependenciaListDTO) =>
		modals.open({
			modalId: 'dar-de-baja-dependencia',
			title: dependencia.deleted_at === null ? 'Dar de baja' : 'Reactivar',
			closeOnClickOutside: false,
			children: <ToggleAltaBaja dependencia={dependencia} />,
		}); */

	return (
		<DataTable
			records={records}
			noRecordsText='No se encontraron dependencias activas'
			withTableBorder
			borderRadius='sm'
			minHeight={150}
			height={350}
			columns={[
				{ accessor: 'id', hidden: true },
				{ accessor: 'nombre' },
				{ accessor: 'numero_de_oficina', title: 'Número de oficina' },
				{ accessor: 'edificio.nombre', title: 'Edificio' },
				{
					accessor: 'created_at',
					title: 'Alta',
					render: (dependencia) => new Date(dependencia.created_at).toLocaleDateString(),
				},
				{
					accessor: 'acciones',
					width: 200,
					render: (dependencia) => {
						return (
							<Flex gap={8}>
								<Tooltip label='Ver' withArrow position='top-start'>
									<ActionIcon variant='filled' onClick={() => openDependenciaModal(dependencia)}>
										<EyeIcon size='1.2rem' />
									</ActionIcon>
								</Tooltip>
								<Tooltip label={`Editar`} withArrow position='top-start'>
									<ActionIcon
										variant='filled'
										color='yellow'
										onClick={() => console.log(dependencia)}
									>
										<PencilIcon size='1.2rem' />
									</ActionIcon>
								</Tooltip>
								<Tooltip label={`Asociar Edificio`} position='top-start'>
									<ActionIcon
										variant='filled'
										color='orange'
										onClick={() => console.log(dependencia)}
									>
										<SwapIcon size='1.2rem' />
									</ActionIcon>
								</Tooltip>
								<Tooltip label={'Dar de baja'} position='top-start'>
									<ActionIcon
										variant='filled'
										color={'red'}
										onClick={() => console.log(dependencia)}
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
