import { Box, Divider, Loader, Select, Stack, Title } from '@mantine/core';
import { useDependencia } from '../../../../hooks/useDependencias';
import { useEdificio } from '../../../../hooks/useEdificio';
import { useEmpleado } from '../../../../hooks/useEmpleado';
import { useState } from 'react';
import { TanstackDataTable } from '../../../../components/TanstackDataTable/TanstackDataTable';
import { createColumnHelper } from '@tanstack/react-table';
import type { EmpleadoListDTO } from '../../../../interfaces/empleados/get-empleados';
import { EmpleadosByDependenciaTable } from '../../components/EmpleadosByDependenciaTable/EmpleadosByDependenciaTable';
import { EmpleadosByEdificioTable } from '../../components/EmpleadosByEdificioTable/EmpleadosByEdificioTable';

export const ListadoPorDependenciaYEdificio = () => {
	const [selectedDependencia, setSelectedDependencia] = useState({ id: '', nombre: '' });
	const [selectedEdificio, setSelectedEdificio] = useState({ id: '', nombre: '' });

	const { useGetDependencias } = useDependencia();
	const { data: dataDependencias, isFetching: isFetchingDependencias } = useGetDependencias();

	const { useGetEdificios } = useEdificio();
	const { data: dataEdificios, isFetching: isFetchingEdificios } = useGetEdificios();

	const { useGetEmpleadosByDependenciaQuery, useGetEmpleadosByEdificioQuery } = useEmpleado();

	const { data: empleadosByDependencia, isFetching: isFetchingEmpleadosByDependencia } =
		useGetEmpleadosByDependenciaQuery(selectedDependencia.id);

	const { data: empleadosByEdificio, isFetching: isFetchingEmpleadosByEdificio } =
		useGetEmpleadosByEdificioQuery(selectedEdificio.id);

	return (
		<Stack gap={16} align='flex-start'>
			<Stack>
				<Title order={2} style={{ marginBottom: 0 }}>
					Empleados por Dependencia
				</Title>
				<Stack gap={8} w={'100%'} align='flex-start'>
					{isFetchingDependencias ? (
						<Loader />
					) : dataDependencias ? (
						<Select
							label='Seleccione una dependencia para buscar'
							disabled={isFetchingEmpleadosByDependencia}
							value={selectedDependencia.id}
							onChange={(_value, option) => {
								if (option) {
									setSelectedDependencia({ id: option.value, nombre: option.label });
								} else {
									setSelectedDependencia({ id: '', nombre: '' });
								}
							}}
							data={dataDependencias.map((d) => ({
								value: String(d.id),
								label: d.nombre,
							}))}
						/>
					) : (
						'No se encontraron dependencias'
					)}
					{isFetchingEmpleadosByDependencia ? (
						<Loader />
					) : empleadosByDependencia ? (
						<Box mt={8}>
							<Title order={5}>
								Empleados pertenecientes a la dependencia {selectedDependencia.nombre}
							</Title>
							<EmpleadosByDependenciaTable records={empleadosByDependencia} />
						</Box>
					) : null}
				</Stack>
			</Stack>
			<Box style={{ width: '100%', background: '#eee' }}>
				<Divider size={1} />
			</Box>
			<Stack>
				<Title order={2} style={{ marginBottom: 0 }}>
					Empleados por Edificio
				</Title>
				<Stack gap={8} w={'100%'} align='flex-start'>
					{isFetchingEdificios ? (
						<Loader />
					) : dataEdificios ? (
						<Select
							label='Seleccione un edificio para buscar'
							disabled={isFetchingEmpleadosByEdificio}
							value={selectedEdificio.id}
							onChange={(_value, option) => {
								if (option) {
									setSelectedEdificio({ id: option.value, nombre: option.label });
								} else {
									setSelectedEdificio({ id: '', nombre: '' });
								}
							}}
							data={dataEdificios.map((d) => ({
								value: String(d.id),
								label: d.nombre,
							}))}
						/>
					) : (
						'No se encontraron Edificios'
					)}
					{isFetchingEmpleadosByEdificio ? (
						<Loader />
					) : empleadosByEdificio ? (
						<Box mt={8}>
							<Title order={5}>
								Empleados pertenecientes al edificio {selectedEdificio.nombre}
							</Title>
							<EmpleadosByEdificioTable records={empleadosByEdificio} />
						</Box>
					) : null}
				</Stack>
			</Stack>
		</Stack>
	);
};
