// You can place this in the same file or a separate one.

import { useState, useEffect } from 'react';
import { useDebouncedValue } from '@mantine/hooks';
import { ActionIcon, Loader, TextInput } from '@mantine/core';
import { MagnifyingGlassIcon, XIcon } from '@phosphor-icons/react';

interface FilterInputProps {
	onDebouncedChange: (value: string) => void;
	label: string;
	placeholder: string;
}

export const CustomFilterInput = ({ onDebouncedChange, label, placeholder }: FilterInputProps) => {
	const [value, setValue] = useState('');
	const [debouncedValue] = useDebouncedValue(value, 300);
	const isLoading = value !== debouncedValue;

	useEffect(() => {
		onDebouncedChange(debouncedValue);
	}, [debouncedValue, onDebouncedChange]);

	const handleClear = () => {
		setValue('');
	};

	return (
		<TextInput
			label={label}
			placeholder={placeholder}
			leftSection={<MagnifyingGlassIcon size={16} />}
			rightSection={
				isLoading ? (
					<Loader size='xs' />
				) : (
					value.length > 0 && (
						<ActionIcon size='sm' variant='transparent' c='dimmed' onClick={handleClear}>
							<XIcon size={14} />
						</ActionIcon>
					)
				)
			}
			value={value}
			onChange={(e) => setValue(e.currentTarget.value)}
		/>
	);
};
