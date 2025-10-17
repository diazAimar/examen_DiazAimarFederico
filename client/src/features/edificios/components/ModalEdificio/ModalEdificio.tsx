import { Box, Center, Divider, List, Loader, Stack, Text } from '@mantine/core';
import type { EdificioListDTO } from '../../../../interfaces/edificios/get-edificios';
import { useEdificio } from '../../../../hooks/useEdificio';
import { CustomDataTable } from '../../../../components/CustomDataTable/CustomDataTable';
import type { DependenciaDTO } from '../../../../interfaces/dependencias/dependencia';
import { TanstackDataTable } from '../../../../components/TanstackDataTable/TanstackDataTable';
import { createColumnHelper } from '@tanstack/react-table';

interface ModalEdificioProps {
	edificio: EdificioListDTO;
}
export const ModalEdificio = ({ edificio }: ModalEdificioProps) => {
	const { useGetEdificioByIdQuery } = useEdificio();
	const { data, isFetching } = useGetEdificioByIdQuery(edificio.id);

	const listItems = [
		{
			label: 'Nombre',
			value: edificio.nombre,
		},
		{
			label: 'Calle',
			value: edificio.calle,
		},
		{
			label: 'Número',
			value: edificio.numero,
		},
		{
			label: 'Piso',
			value: edificio.piso,
		},
		{
			label: 'Alta',
			value: new Date(edificio.created_at).toLocaleString(),
		},
		{
			label: 'Baja',
			value: edificio.deleted_at ? new Date(edificio.deleted_at).toLocaleString() : '-',
		},
	];

	const columnHelper = createColumnHelper<DependenciaDTO>();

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
		columnHelper.display({
			id: 'empleados',
			header: 'Empleados',
			cell: ({ row }) => {
				const empleados = row.original.empleados;
				return (
					<Box component='ul' m={0} p={0} style={{ overflow: 'auto' }} mah={100}>
						{empleados?.length && empleados.length > 0 ? (
							empleados?.map((e, idx) => (
								<li key={idx}>
									{e.nombre} {e.apellido}.
								</li>
							))
						) : (
							<li>Sin empleados</li>
						)}
					</Box>
				);
			},
		}),
	];

	return (
		<Stack gap={16}>
			<Box>
				{listItems.map((item) => (
					<Text size='sm' key={item.label}>
						<Text span fw='bold'>
							{item.label}:{' '}
						</Text>
						{item.value}
					</Text>
				))}
			</Box>
			{isFetching ? (
				<Center>
					<Loader size='lg' />
				</Center>
			) : data ? (
				<>
					{data.dependencias ? (
						<Box>
							<Text style={{ display: 'flex', alignItems: 'center' }}>Dependencias asociadas:</Text>
							<TanstackDataTable
								data={data.dependencias.length > 0 ? data.dependencias : []}
								columns={columns}
							/>
						</Box>
					) : null}
					<Divider />
				</>
			) : null}
		</Stack>
	);
};
