import { ActionIcon, Box, Center, Collapse, Divider, Loader, Stack, Text } from '@mantine/core';
import { useEmpleado } from '../../../../hooks/useEmpleado';
import type { EmpleadoListDTO } from '../../../../interfaces/empleados/get-empleados';
import { CaretDownIcon, CaretRightIcon } from '@phosphor-icons/react';
import { useDisclosure } from '@mantine/hooks';
import { TanstackDataTable } from '../../../../components/TanstackDataTable/TanstackDataTable';
import { createColumnHelper } from '@tanstack/react-table';
import type { HistorialTrasladoDTO } from '../../../../interfaces/historial-traslado/historial-traslado';

interface ModalEmpleadoProps {
	empleado: EmpleadoListDTO;
}
export const ModalEmpleado = ({ empleado }: ModalEmpleadoProps) => {
	const { useGetEmpleadoByIdQuery } = useEmpleado();
	const { data, isFetching } = useGetEmpleadoByIdQuery(empleado.id);
	const [isDependenciaOpened, { toggle: toggleDependencia }] = useDisclosure(false);
	const [isEdificioOpened, { toggle: toggleEdificio }] = useDisclosure(false);

	const columnHelper = createColumnHelper<HistorialTrasladoDTO>();

	const listItems = [
		{
			label: 'Nombre completo',
			value: empleado.nombre + ' ' + empleado.apellido,
		},
		{
			label: 'DNI',
			value: empleado.dni,
		},
		{
			label: 'Legajo',
			value: empleado.legajo,
		},
		{
			label: 'Dependencia',
			value: empleado.dependencia?.nombre ?? 'Sin asignar',
		},
		{
			label: 'Alta',
			value: new Date(empleado.created_at).toLocaleString(),
		},
		{
			label: 'Baja',
			value: empleado.deleted_at ? new Date(empleado.deleted_at).toLocaleString() : '-',
		},
	];

	const columns = [
		columnHelper.accessor('id', {
			header: 'ID',
		}),

		columnHelper.accessor('created_at', {
			header: 'Fecha de traslado',
			enableSorting: false,
			enableColumnFilter: false,
			cell: (info) => new Date(info.getValue()).toLocaleDateString(),
		}),

		columnHelper.accessor('dependencia_origen.nombre', {
			header: 'Dependencia de Origen',
		}),

		columnHelper.accessor('dependencia_destino.nombre', {
			header: 'Dependencia de Destino',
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
			{data?.dependencia ? <Divider /> : null}
			{isFetching ? (
				<Center>
					<Loader size='lg' />
				</Center>
			) : data ? (
				<>
					{data.dependencia ? (
						<Box>
							<Text style={{ display: 'flex', alignItems: 'center' }}>
								Dependencia {data.dependencia.nombre}
								<ActionIcon onClick={() => toggleDependencia()} color='black' variant='transparent'>
									{isDependenciaOpened ? <CaretDownIcon size={16} /> : <CaretRightIcon size={16} />}
								</ActionIcon>
							</Text>
							<Collapse in={isDependenciaOpened}>
								<Box style={{ margin: '0 0 0 16px' }}>
									<Text>Número de oficina: {data.dependencia.numero_de_oficina}</Text>
									{data.dependencia.edificio ? (
										<>
											<Text style={{ display: 'flex', alignItems: 'center' }}>
												Edificio {data.dependencia.edificio.nombre}
												<ActionIcon
													onClick={() => toggleEdificio()}
													color='black'
													variant='transparent'
												>
													{isEdificioOpened ? (
														<CaretDownIcon size={16} />
													) : (
														<CaretRightIcon size={16} />
													)}
												</ActionIcon>
											</Text>
											<Collapse in={isEdificioOpened}>
												<Box style={{ margin: '0 0 0 16px' }}>
													<Text>Calle: {data.dependencia.edificio.calle}</Text>
													<Text>Número: {data.dependencia.edificio.numero}</Text>
													<Text>Piso: {data.dependencia.edificio.piso}</Text>
												</Box>
											</Collapse>
										</>
									) : (
										<Text>No asignada a un edificio</Text>
									)}
								</Box>
							</Collapse>
						</Box>
					) : null}
					<Divider />
					<Box>
						<Text mb={4}>Historial de traslados: </Text>
						<TanstackDataTable
							columns={columns}
							data={data.historialTraslados.length > 0 ? data.historialTraslados : []}
						/>
					</Box>
				</>
			) : null}
		</Stack>
	);
};
