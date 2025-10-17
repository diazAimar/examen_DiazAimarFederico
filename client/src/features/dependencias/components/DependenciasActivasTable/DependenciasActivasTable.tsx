import { ActionIcon, Flex, Tooltip } from '@mantine/core';
import { EyeIcon, PencilIcon, SwapIcon, TrashIcon } from '@phosphor-icons/react';
import type { DependenciaListDTO } from '../../../../interfaces/dependencias/get-dependencias';
import { modals } from '@mantine/modals';
import { ModalDependencia } from '../ModalDependencia/ModalDependencia';
import { FormUpdateDependencia } from '../../forms/FormUpdateDependencia/FormUpdateDependencia';
import { FormAsociarEdificio } from '../../forms/FormAsociarEdificio/FormAsociarEdificio';
import { ToggleAltaBaja } from '../ToggleAltaBajaDependencia/ToggleAltaBajaDependencia';
import { TanstackDataTable } from '../../../../components/TanstackDataTable/TanstackDataTable';
import { createColumnHelper } from '@tanstack/react-table';

interface DependenciaTableProps {
	records: DependenciaListDTO[];
}

export const DependenciasActivasTable = ({ records }: DependenciaTableProps) => {
	const openDependenciaModal = (dependencia: DependenciaListDTO) =>
		modals.open({
			title: `Información de ${dependencia.nombre}`,
			children: <ModalDependencia dependencia={dependencia} />,
			size: 'xl',
		});

	const openUpdateDependenciaModal = (dependencia: DependenciaListDTO) =>
		modals.open({
			modalId: 'form-edit-dependencia',
			title: `Editar: ${dependencia.nombre} `,
			children: <FormUpdateDependencia dependencia={dependencia} />,
		});

	const openAsociarEdificioModal = (dependencia: DependenciaListDTO) =>
		modals.open({
			modalId: 'form-asociar-edificio-dependencia',
			title: `Asociar edificio`,
			children: <FormAsociarEdificio dependencia={dependencia} />,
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
		columnHelper.accessor((row) => row.edificio?.nombre, {
			id: 'edificio',
			header: 'Edificio',
			cell: (info) => info.getValue() ?? '',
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
				const dependencia = row.original;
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
								onClick={() => openUpdateDependenciaModal(dependencia)}
							>
								<PencilIcon size='1.2rem' />
							</ActionIcon>
						</Tooltip>
						<Tooltip label={`Asociar Edificio`} position='top-start'>
							<ActionIcon
								variant='filled'
								color='orange'
								onClick={() => openAsociarEdificioModal(dependencia)}
							>
								<SwapIcon size='1.2rem' />
							</ActionIcon>
						</Tooltip>
						<Tooltip label={'Dar de baja'} position='top-start'>
							<ActionIcon
								variant='filled'
								color={'red'}
								onClick={() => openToggleAltaBajaModal(dependencia)}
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
