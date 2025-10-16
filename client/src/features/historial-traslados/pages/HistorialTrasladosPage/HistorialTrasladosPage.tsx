import { Center, Loader, Stack, Title } from '@mantine/core';
import { useHistorialTraslado } from '../../../../hooks/useHistorialTraslados';
import { HistorialTrasladosTable } from '../../components/HistorialTrasladosTable/HistorialTrasladosTable';

export const HistorialTrasladosPage = () => {
	const { useGetHistorialTrasladosQuery } = useHistorialTraslado();

	const { data, isFetching } = useGetHistorialTrasladosQuery();

	if (isFetching) {
		return (
			<Center style={{ minHeight: '90vh' }}>
				<Loader size='lg' />
			</Center>
		);
	}

	return (
		<Stack gap={16} align='flex-start'>
			<Title order={2} style={{ marginBottom: 0 }}>
				Historial de traslados
			</Title>
			<Stack gap={8} w={'100%'}>
				<div style={{ width: '100%' }}>
					<HistorialTrasladosTable records={data ?? []} />
				</div>
			</Stack>
		</Stack>
	);
};
