import type { EmpleadoListDTO } from '../../../../interfaces/empleados/get-empleados';
import { createColumnHelper } from '@tanstack/react-table';
import { TanstackDataTable } from '../../../../components/TanstackDataTable/TanstackDataTable';

interface EmpleadosByEdificioTableProps {
	records: EmpleadoListDTO[];
}

export const EmpleadosByEdificioTable = ({ records }: EmpleadosByEdificioTableProps) => {
	const columnHelper = createColumnHelper<EmpleadoListDTO>();

	const columns = [
		columnHelper.accessor('id', {
			header: 'ID',
		}),
		columnHelper.accessor('nombre', {
			header: 'Nombre',
		}),
		columnHelper.accessor('apellido', {
			header: 'Apellido',
		}),
		columnHelper.accessor('dni', {
			header: 'DNI',
		}),
		columnHelper.accessor('legajo', {
			header: 'Legajo',
		}),
	];

	return <TanstackDataTable data={records} columns={columns} />;
};
