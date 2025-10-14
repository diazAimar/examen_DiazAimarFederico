import { Alert, Box, Button, Flex, Loader, Stack } from '@mantine/core';
import type { EmpleadoListDTO } from '../../../../interfaces/empleados/get-empleados';
import { WarningIcon } from '@phosphor-icons/react';
import { modals } from '@mantine/modals';
import { useEmpleado } from '../../../../hooks/useEmpleado';

interface ModalFormUpdateEmpleadoProps {
	empleado: EmpleadoListDTO;
}
export const DarDeBajaEmpleado = ({ empleado }: ModalFormUpdateEmpleadoProps) => {
	const { useDarDeBajaEmpleado } = useEmpleado();
	const { mutateAsync, isPending } = useDarDeBajaEmpleado();

	return (
		<Stack gap={16}>
			<Alert variant='filled' color='red' icon={<WarningIcon />}>
				Está por dar de baja al empleado {empleado.nombre} {empleado.apellido}. ¿Desea continuar?
			</Alert>

			<Flex gap={8} justify='flex-end'>
				<Button variant='default' onClick={() => modals.close('dar-de-baja-empleado')}>
					Cancelar
				</Button>
				<Button color='red' onClick={() => mutateAsync(empleado.id)}>
					{isPending ? (
						<>
							<Loader color='white' size={25} mr={8} />
							Dando de baja
						</>
					) : (
						'Dar de baja'
					)}
				</Button>
			</Flex>
		</Stack>
	);
};
