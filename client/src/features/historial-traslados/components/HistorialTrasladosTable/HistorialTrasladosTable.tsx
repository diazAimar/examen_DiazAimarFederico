import { DataTable } from 'mantine-datatable';
import { ActionIcon, Flex, Tooltip } from '@mantine/core';
import {
	ArrowCounterClockwiseIcon,
	EyeIcon,
	PencilIcon,
	SwapIcon,
	TrashIcon,
} from '@phosphor-icons/react';
import { CustomDataTable } from '../../../../components/CustomDataTable/CustomDataTable';
import type { HistorialTrasladoDTO } from '../../../../interfaces/historial-traslado/historial-traslado';
import { createColumnHelper } from '@tanstack/react-table';
import { TanstackDataTable } from '../../../../components/TanstackDataTable/TanstackDataTable';

interface HistorialTrasladosTableProps {
	records: HistorialTrasladoDTO[];
}

export const HistorialTrasladosTable = ({ records }: HistorialTrasladosTableProps) => {
	const columnHelper = createColumnHelper<HistorialTrasladoDTO>();

	const columns = [
		columnHelper.accessor('id', {
			header: 'ID',
			enableHiding: true,
			cell: (info) => info.getValue(),
			enableColumnFilter: false, // No filter for ID
		}),
		columnHelper.accessor('empleado.nombre', {
			header: 'Nombre',
			cell: (info) => info.getValue(),
		}),
		columnHelper.accessor('empleado.apellido', {
			header: 'Apellido',
			cell: (info) => info.getValue(),
		}),
		columnHelper.accessor((row) => row.dependencia_origen?.nombre, {
			id: 'dependencia_origen_nombre',
			header: 'Dependencia Origen',
			cell: (info) => info.getValue() ?? '',
			enableSorting: true,
		}),

		columnHelper.accessor((row) => row.dependencia_destino?.nombre, {
			id: 'dependencia_destino_nombre',
			header: 'Dependencia Destino',
			cell: (info) => info.getValue() ?? '',
			enableSorting: true,
		}),
	];

	return (
		<>
			<TanstackDataTable data={records} columns={columns} />
			{/* 	<CustomDataTable
			records={records}
			noRecordsText='No se encontraron traslados'
			columns={[
				{ accessor: 'id', hidden: true },
				{
					accessor: 'empleado',
					title: 'Empleado',
					render: (historialTraslado) =>
						historialTraslado.empleado?.nombre + ' ' + historialTraslado.empleado?.apellido,
				},
				{
					accessor: 'dependencia_origen',
					title: 'Dependencia Origen',
					render: (historialTraslado) => historialTraslado.dependencia_origen?.nombre ?? '',
				},
				{
					accessor: 'dependencia_destino',
					title: 'Dependencia Destino',
					render: (historialTraslado) => historialTraslado.dependencia_destino?.nombre ?? '',
				},
				{
					accessor: 'created_at',
					title: 'Fecha de traslado',
					render: (empleado) => new Date(empleado.created_at).toLocaleDateString(),
				},
			]}
		/> */}
		</>
	);
};
