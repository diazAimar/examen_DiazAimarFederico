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

interface HistorialTrasladosTableProps {
	records: HistorialTrasladoDTO[];
}

export const HistorialTrasladosTable = ({ records }: HistorialTrasladosTableProps) => {
	return (
		<CustomDataTable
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
		/>
	);
};
