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

		columnHelper.accessor((row) => row.created_at, {
			id: 'created_at',
			header: 'Fecha',
			cell: (info) => {
				const value = info.getValue() as string;
				const fecha = new Date(value);
				return fecha ? fecha.toLocaleDateString() : '';
			},
			enableSorting: false,
			enableColumnFilter: false,
		}),
	];

	return <TanstackDataTable data={records} columns={columns} />;
};
