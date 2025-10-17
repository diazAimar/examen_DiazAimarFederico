import type { EmpleadoListDTO } from '../../../../interfaces/empleados/get-empleados';
import { createColumnHelper } from '@tanstack/react-table';
import { TanstackDataTable } from '../../../../components/TanstackDataTable/TanstackDataTable';

interface EmpleadosByDependenciaTableProps {
	records: EmpleadoListDTO[];
}

export const EmpleadosByDependenciaTable = ({ records }: EmpleadosByDependenciaTableProps) => {
	const columnHelper = createColumnHelper<EmpleadoListDTO>();

	const columns = [
		columnHelper.accessor('id', {
			header: 'ID',
		}),

		columnHelper.accessor('nombre', {
			header: 'Nombre',
			cell: (info) => info.getValue(),
		}),

		columnHelper.accessor('apellido', {
			header: 'Apellido',
			cell: (info) => info.getValue(),
		}),

		columnHelper.accessor('dni', {
			header: 'DNI',
			cell: (info) => info.getValue(),
		}),

		columnHelper.accessor('legajo', {
			header: 'Legajo',
			cell: (info) => info.getValue(),
		}),
	];

	return <TanstackDataTable data={records} columns={columns} />;
};
