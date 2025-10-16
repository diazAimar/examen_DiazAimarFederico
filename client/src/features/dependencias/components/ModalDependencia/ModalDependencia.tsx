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
						<DataTable
							withTableBorder
							borderRadius='sm'
							height={350}
							scrollAreaProps={{ type: 'always' }}
							noHeader={data.empleados.length > 0 ? false : true}
							columns={[
								{ accessor: 'id', hidden: true },
								{ accessor: 'nombre', title: 'Nombre' },
								{ accessor: 'apellido', title: 'Apellido' },
							]}
							records={data.empleados.length > 0 ? data.empleados : []}
							noRecordsText={`No se encontraron empleados asociados a la dependencia`}
						/>
					</Box>
				</>
			) : null}
		</Stack>
	);
};
