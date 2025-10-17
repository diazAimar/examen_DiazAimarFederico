import {
	ActionIcon,
	Box,
	Button,
	Center,
	Collapse,
	Divider,
	Flex,
	Loader,
	Space,
	Stack,
	Text,
} from '@mantine/core';
import { CaretDownIcon, CaretRightIcon } from '@phosphor-icons/react';
import { useDisclosure } from '@mantine/hooks';
import { DataTable } from 'mantine-datatable';
import type { DependenciaListDTO } from '../../../../interfaces/dependencias/get-dependencias';
import { useDependencia } from '../../../../hooks/useDependencias';
import { TanstackDataTable } from '../../../../components/TanstackDataTable/TanstackDataTable';
import { createColumnHelper } from '@tanstack/react-table';
import type { EmpleadoDTO } from '../../../../interfaces/empleados/empleado';

interface ModalDependenciaProps {
	dependencia: DependenciaListDTO;
}
export const ModalDependencia = ({ dependencia }: ModalDependenciaProps) => {
	const { useGetDependenciaByIdQuery } = useDependencia();
	const { data, isFetching } = useGetDependenciaByIdQuery(dependencia.id);
	const [isEdificioOpened, { toggle: toggleEdificio }] = useDisclosure(false);

	const listItems = [
		{
			label: 'Nombre',
			value: dependencia.nombre,
		},
		{
			label: 'Número de oficina',
			value: dependencia.numero_de_oficina,
		},
		{
			label: 'Alta',
			value: new Date(dependencia.created_at).toLocaleString(),
		},
		{
			label: 'Baja',
			value: dependencia.deleted_at ? new Date(dependencia.deleted_at).toLocaleString() : '-',
		},
	];

	const columnHelper = createColumnHelper<EmpleadoDTO>();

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
			{data?.edificio ? <Divider /> : null}
			{isFetching ? (
				<Center>
					<Loader size='lg' />
				</Center>
			) : data ? (
				<>
					{data.edificio ? (
						<Box>
							<Text style={{ display: 'flex', alignItems: 'center' }}>
								Edificio {data.edificio.nombre}
								<ActionIcon onClick={() => toggleEdificio()} color='black' variant='transparent'>
									{isEdificioOpened ? <CaretDownIcon size={16} /> : <CaretRightIcon size={16} />}
								</ActionIcon>
							</Text>
							<Collapse in={isEdificioOpened}>
								<Box style={{ margin: '0 0 0 16px' }}>
									<Text>Calle: {data.edificio.calle}</Text>
									<Text>Número: {data.edificio.numero}</Text>
									<Text>Piso: {data.edificio.piso}</Text>
								</Box>
							</Collapse>
						</Box>
					) : null}
					<Divider />
					<Box>
						<Text mb={4}>Empleados: </Text>
						<TanstackDataTable
							data={data.empleados.length > 0 ? data.empleados : []}
							columns={columns}
						/>
					</Box>
				</>
			) : null}
		</Stack>
	);
};
