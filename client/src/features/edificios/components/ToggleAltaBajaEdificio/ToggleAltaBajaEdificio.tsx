import { Alert, Button, Flex, Loader, Stack } from '@mantine/core';
import { WarningIcon } from '@phosphor-icons/react';
import { modals } from '@mantine/modals';
import type { EdificioListDTO } from '../../../../interfaces/edificios/get-edificios';
import { useEdificio } from '../../../../hooks/useEdificio';

interface ModalFormToggleAltaBajaEdificioProps {
	edificio: EdificioListDTO;
}
export const ToggleAltaBajaEdificio = ({ edificio }: ModalFormToggleAltaBajaEdificioProps) => {
	const { useToggleAltaBajaEdificio } = useEdificio();
	const { mutateAsync, isPending, isSuccess } = useToggleAltaBajaEdificio();
	const edificioActivo = edificio.deleted_at === null;

	return (
		<Stack gap={16}>
			<Alert variant='filled' color={edificioActivo ? 'red' : 'gray'} icon={<WarningIcon />}>
				Está por {edificioActivo ? 'dar de baja ' : 'reactivar '} el edificio {edificio.nombre}.
				¿Desea continuar?
			</Alert>

			<Flex gap={8} justify='flex-end'>
				<Button variant='default' onClick={() => modals.close('toggle-edificio')}>
					Cancelar
				</Button>
				<Button
					color={edificioActivo ? 'red' : 'gray'}
					onClick={() => mutateAsync(edificio.id)}
					disabled={isPending || isSuccess}
				>
					{isPending ? (
						<>
							<Loader color='white' size={25} mr={8} />
							{edificioActivo ? 'Dando de baja' : 'Reactivando'}
						</>
					) : edificioActivo ? (
						'Dar de baja'
					) : (
						'Reactivar'
					)}
				</Button>
			</Flex>
		</Stack>
	);
};
