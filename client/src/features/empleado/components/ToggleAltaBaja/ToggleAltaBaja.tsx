import { Alert, Button, Flex, Loader, Stack } from '@mantine/core';
import type { EmpleadoListDTO } from '../../../../interfaces/empleados/get-empleados';
import { WarningIcon } from '@phosphor-icons/react';
import { modals } from '@mantine/modals';
import { useEmpleado } from '../../../../hooks/useEmpleado';

interface ModalFormUpdateEmpleadoProps {
	empleado: EmpleadoListDTO;
}
export const ToggleAltaBaja = ({ empleado }: ModalFormUpdateEmpleadoProps) => {
	const { useToggleAltaBajaEmpleado } = useEmpleado();
	const { mutateAsync, isPending, isSuccess } = useToggleAltaBajaEmpleado();
	const empleadoActivo = empleado.deleted_at === null;

	return (
		<Stack gap={16}>
			<Alert variant='filled' color={empleadoActivo ? 'red' : 'gray'} icon={<WarningIcon />}>
				Está por {empleadoActivo ? 'dar de baja ' : 'reactivar '} al empleado {empleado.nombre}{' '}
				{empleado.apellido}. ¿Desea continuar?
			</Alert>

			<Flex gap={8} justify='flex-end'>
				<Button variant='default' onClick={() => modals.close('dar-de-baja-empleado')}>
					Cancelar
				</Button>
				<Button
					color={empleadoActivo ? 'red' : 'gray'}
					onClick={() => mutateAsync(empleado.id)}
					disabled={isPending || isSuccess}
				>
					{isPending ? (
						<>
							<Loader color='white' size={25} mr={8} />
							{empleadoActivo ? 'Dando de baja' : 'Reactivando'}
						</>
					) : empleadoActivo ? (
						'Dar de baja'
					) : (
						'Reactivar'
					)}
				</Button>
			</Flex>
		</Stack>
	);
};
