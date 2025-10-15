import { ActionIcon, Flex, Tooltip } from '@mantine/core';
import { EyeIcon, PencilIcon, SwapIcon, TrashIcon } from '@phosphor-icons/react';
import type { DependenciaListDTO } from '../../../../interfaces/dependencias/get-dependencias';
import { modals } from '@mantine/modals';
import { ModalDependencia } from '../ModalDependencia/ModalDependencia';
import { CustomDataTable } from '../../../../components/CustomDataTable/CustomDataTable';
import { useMemo, useState } from 'react';
import { CustomFilterInput } from '../../../../components/CustomFilterInput/CustomFilterInput';

interface DependenciaTableProps {
	records: DependenciaListDTO[];
}

export const DependenciasActivasTable = ({ records }: DependenciaTableProps) => {
	const [finalDependenciaQuery, setFinalDependenciasQuery] = useState<string>('');

	const openDependenciaModal = (dependencia: DependenciaListDTO) =>
		modals.open({
			title: `Información de ${dependencia.nombre}`,
			children: <ModalDependencia dependencia={dependencia} />,
			size: 'xl',
		});

	/*const openUpdateEmpleadoModal = (dependencia: DependenciaListDTO) =>
		modals.open({
			modalId: 'form-edit-dependencia',
			title: `Editar: ${dependencia.nombre} ${dependencia.apellido}`,
			children: <FormUpdateEmpleado dependencia={dependencia} />,
		});

	const openAsociarDependenciaModal = (dependencia: DependenciaListDTO) =>
		modals.open({
			modalId: 'form-asociar-dependencia-dependencia',
			title: `Asociar dependencia`,
			children: <FormAsociarDependencia dependencia={dependencia} />,
		});

	const openToggleAltaBajaModal = (dependencia: DependenciaListDTO) =>
		modals.open({
			modalId: 'dar-de-baja-dependencia',
			title: dependencia.deleted_at === null ? 'Dar de baja' : 'Reactivar',
			closeOnClickOutside: false,
			children: <ToggleAltaBaja dependencia={dependencia} />,
		}); */

	const filteredRecords = useMemo(() => {
		if (!finalDependenciaQuery) {
			return records;
		}

		const query = finalDependenciaQuery.trim().toLowerCase();
		return records.filter(({ nombre }) => nombre.toLowerCase().includes(query));
	}, [records, finalDependenciaQuery]);

	const columns = useMemo(
		() => [
			{ accessor: 'id', hidden: true },
			{
				accessor: 'nombre',
				filter: (
					<CustomFilterInput
						label='Dependencias por nombre'
						placeholder='Buscar dependencias'
						onDebouncedChange={setFinalDependenciasQuery}
					/>
				),
				filtering: finalDependenciaQuery !== '',
			},
			{ accessor: 'numero_de_oficina', title: 'Número de oficina' },
			{ accessor: 'edificio.nombre', title: 'Edificio' },
			{
				accessor: 'created_at',
				title: 'Alta',
				render: (dependencia: DependenciaListDTO) =>
					new Date(dependencia.created_at).toLocaleDateString(),
			},
			{
				accessor: 'acciones',
				width: 200,
				render: (dependencia: DependenciaListDTO) => {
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
								<ActionIcon variant='filled' color={'red'} onClick={() => console.log(dependencia)}>
									<TrashIcon size='1.2rem' />
								</ActionIcon>
							</Tooltip>
						</Flex>
					);
				},
			},
		],
		[finalDependenciaQuery]
	);

	return (
		<CustomDataTable
			records={filteredRecords}
			noRecordsText='No se encontraron dependencias activas'
			columns={columns}
		/>
	);
};
