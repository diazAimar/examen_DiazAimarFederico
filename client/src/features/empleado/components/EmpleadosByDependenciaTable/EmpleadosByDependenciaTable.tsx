import { DataTable } from 'mantine-datatable';
import { ActionIcon, Flex, Tooltip } from '@mantine/core';
import {
	ArrowCounterClockwiseIcon,
	EyeIcon,
	PencilIcon,
	SwapIcon,
	TrashIcon,
} from '@phosphor-icons/react';
import type { EmpleadoListDTO } from '../../../../interfaces/empleados/get-empleados';
import { modals } from '@mantine/modals';
import { ModalEmpleado } from '../ModalEmpleado/ModalEmpleado';
import { FormUpdateEmpleado } from '../../forms/FormUpdateEmpleado/FormUpdateEmpleado';
import { FormAsociarDependencia } from '../../forms/FormAsociarDependencia/FormAsociarDependencia';
import { ToggleAltaBaja } from '../ToggleAltaBaja/ToggleAltaBaja';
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
