import { DataTable, type DataTableColumn } from 'mantine-datatable';
import { useEffect, useState } from 'react';

interface CustomDataTableProps<T> {
	records: T[];
	columns: DataTableColumn<T>[];
	noRecordsText?: string;
	minHeight?: number;
	pageSize?: number;
	rowExpansion?: any;
}

const PAGE_SIZES = [5, 10, 20, 40];

export const CustomDataTable = <T,>({
	records,
	noRecordsText,
	columns,
	minHeight = 150,
	rowExpansion = null,
}: CustomDataTableProps<T>) => {
	const [page, setPage] = useState(1);
	const [pageSize, setPageSize] = useState(PAGE_SIZES[1]);
	const [paginatedRecords, setPaginatedRecords] = useState(records.slice(0, pageSize));

	useEffect(() => {
		setPage(1);
	}, [pageSize]);

	useEffect(() => {
		const from = (page - 1) * pageSize;
		const to = from + pageSize;
		setPaginatedRecords(records.slice(from, to));
	}, [page, pageSize, records]);

	return (
		<DataTable
			rowExpansion={rowExpansion}
			records={paginatedRecords}
			totalRecords={records.length}
			recordsPerPageOptions={PAGE_SIZES}
			recordsPerPageLabel='Registros por página'
			onRecordsPerPageChange={setPageSize}
			recordsPerPage={pageSize}
			page={page}
			onPageChange={setPage}
			noRecordsText={noRecordsText}
			columns={columns}
			withTableBorder
			borderRadius='sm'
			minHeight={minHeight}
			highlightOnHover
		/>
	);
};
