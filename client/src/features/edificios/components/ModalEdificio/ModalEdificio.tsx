import { Box, Center, Divider, List, Loader, Stack, Text } from '@mantine/core';
import type { EdificioListDTO } from '../../../../interfaces/edificios/get-edificios';
import { useEdificio } from '../../../../hooks/useEdificio';
import { CustomDataTable } from '../../../../components/CustomDataTable/CustomDataTable';
import type { DependenciaDTO } from '../../../../interfaces/dependencias/dependencia';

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
							<CustomDataTable
								records={data.dependencias.length > 0 ? data.dependencias : []}
								noRecordsText={`No se encontraron dependencias asociadas al edificio`}
								columns={[
									{ accessor: 'id', hidden: true },
									{ accessor: 'nombre', title: 'Nombre' },
									{ accessor: 'numero_de_oficina', title: 'Número de oficina' },
									{
										accessor: 'empleados',
										title: 'Empleados',
										render: (dependencia) => dependencia.empleados?.length,
									},
								]}
								rowExpansion={{
									allowMultiple: true,
									content: (dependencia: { record: DependenciaDTO }) => {
										if (
											!dependencia.record?.empleados?.length ||
											dependencia.record?.empleados?.length < 1
										) {
											return <Text p={8}>No hay empleados en esta dependencia</Text>;
										} else {
											return (
												<Box p={8}>
													<Text fw='bold'>Empleados:</Text>
													<List>
														{dependencia.record.empleados.map((empleado) => (
															<List.Item>
																{empleado.nombre} {empleado.apellido} (legajo {empleado.legajo}){' '}
															</List.Item>
														))}
													</List>
												</Box>
											);
										}
									},
								}}
							/>
						</Box>
					) : null}
					<Divider />
				</>
			) : null}
		</Stack>
	);
};
