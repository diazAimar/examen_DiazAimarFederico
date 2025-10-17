// src/components/ReusableMantineTable.tsx

import { useState } from 'react';
import {
	useReactTable,
	getCoreRowModel,
	getPaginationRowModel,
	getSortedRowModel,
	getFilteredRowModel,
	flexRender,
	type ColumnDef,
	type SortingState,
	type ColumnFiltersState,
} from '@tanstack/react-table';
import {
	Table,
	Group,
	TextInput,
	Pagination,
	Select,
	Stack,
	Text,
	ScrollArea,
	ActionIcon,
} from '@mantine/core';
import { ListIcon, SortAscendingIcon, SortDescendingIcon } from '@phosphor-icons/react';

interface ReusableMantineTableProps<TData> {
	data: TData[];
	columns: ColumnDef<TData, any>[];
}

export function TanstackDataTable<TData>({ data, columns }: ReusableMantineTableProps<TData>) {
	const [sorting, setSorting] = useState<SortingState>([]);
	const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);

	const table = useReactTable({
		data,
		columns,
		initialState: {
			columnVisibility: {
				id: false,
			},
		},
		getCoreRowModel: getCoreRowModel(),
		getPaginationRowModel: getPaginationRowModel(),
		getSortedRowModel: getSortedRowModel(),
		getFilteredRowModel: getFilteredRowModel(),
		state: {
			sorting,
			columnFilters,
		},
		defaultColumn: {
			filterFn: 'includesString',
		},
		onSortingChange: setSorting,
		onColumnFiltersChange: setColumnFilters,
	});

	const getRecordsShownData = () => {
		const { pageIndex, pageSize } = table.getState().pagination;
		const total = table.getRowCount();
		const start = pageIndex * pageSize + 1;
		const end = Math.min((pageIndex + 1) * pageSize, total);
		return `${start} - ${end} / ${total}`;
	};

	return (
		<Stack>
			<ScrollArea>
				<Table highlightOnHover withTableBorder withColumnBorders>
					<Table.Thead>
						{table.getHeaderGroups().map((headerGroup) => (
							<Table.Tr key={headerGroup.id}>
								{headerGroup.headers.map((header) => (
									<Table.Th key={header.id}>
										<Group gap='xs' wrap='nowrap'>
											<Text fw='bold' size='sm'>
												{flexRender(header.column.columnDef.header, header.getContext())}
											</Text>
											<ActionIcon
												variant='transparent'
												color='gray'
												onClick={header.column.getToggleSortingHandler()}
												disabled={!header.column.getCanSort()}
												style={{ cursor: header.column.getCanSort() ? 'pointer' : 'default' }}
											>
												{header.column.getCanSort() && (
													<span>
														{{
															asc: <SortDescendingIcon size={20} />,
															desc: <SortAscendingIcon size={20} />,
														}[header.column.getIsSorted() as string] ?? <ListIcon size={20} />}
													</span>
												)}
											</ActionIcon>
										</Group>

										{header.column.getCanFilter() ? (
											<TextInput
												mt='sm'
												placeholder={`Buscar por ${header.column.columnDef.header}...`}
												value={(header.column.getFilterValue() as string) ?? ''}
												onChange={(e) => header.column.setFilterValue(e.target.value)}
												size='xs'
											/>
										) : null}
									</Table.Th>
								))}
							</Table.Tr>
						))}
					</Table.Thead>
					<Table.Tbody>
						{table.getRowModel().rows.length > 0 ? (
							table.getRowModel().rows.map((row) => (
								<Table.Tr key={row.id}>
									{row.getVisibleCells().map((cell) => (
										<Table.Td key={cell.id}>
											{flexRender(cell.column.columnDef.cell, cell.getContext())}
										</Table.Td>
									))}
								</Table.Tr>
							))
						) : (
							<Table.Tr>
								<Table.Td colSpan={table.getVisibleLeafColumns().length} ta='center'>
									Sin registros
								</Table.Td>
							</Table.Tr>
						)}
					</Table.Tbody>
				</Table>
			</ScrollArea>

			<Group justify='space-between' mt='md'>
				<Group gap='xs'>
					<Text size='sm'>Registros por página:</Text>
					<Select
						style={{ width: 75 }}
						value={String(table.getState().pagination.pageSize)}
						onChange={(value) => {
							if (value) {
								table.setPageSize(Number(value));
							}
						}}
						data={['5', '10', '20', '40']}
					/>

					<Text size='sm' c='dimmed'>
						{getRecordsShownData()}
					</Text>
				</Group>

				<Text size='sm' c='dimmed'>
					Página {table.getPageCount() > 0 ? table.getState().pagination.pageIndex + 1 : 0} de{' '}
					{table.getPageCount()}
				</Text>

				<Pagination
					total={table.getPageCount()}
					value={table.getState().pagination.pageIndex + 1}
					onChange={(page) => table.setPageIndex(page - 1)}
				/>
			</Group>
		</Stack>
	);
}
