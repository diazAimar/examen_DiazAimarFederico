import { Alert, Button, Flex, Loader, Stack } from '@mantine/core';
import { WarningIcon } from '@phosphor-icons/react';
import { modals } from '@mantine/modals';
import type { DependenciaListDTO } from '../../../../interfaces/dependencias/get-dependencias';
import { useDependencia } from '../../../../hooks/useDependencias';

interface ModalFormToggleAltaBajaDependenciaProps {
	dependencia: DependenciaListDTO;
}
export const ToggleAltaBaja = ({ dependencia }: ModalFormToggleAltaBajaDependenciaProps) => {
	const { useToggleAltaBajaDependencia } = useDependencia();
	const { mutateAsync, isPending, isSuccess } = useToggleAltaBajaDependencia();
	const dependenciaActiva = dependencia.deleted_at === null;

	return (
		<Stack gap={16}>
			<Alert variant='filled' color={dependenciaActiva ? 'red' : 'gray'} icon={<WarningIcon />}>
				Está por {dependenciaActiva ? 'dar de baja ' : 'reactivar '} a la dependencia{' '}
				{dependencia.nombre}. ¿Desea continuar?
			</Alert>

			<Flex gap={8} justify='flex-end'>
				<Button variant='default' onClick={() => modals.close('toggle-dependencia')}>
					Cancelar
				</Button>
				<Button
					color={dependenciaActiva ? 'red' : 'gray'}
					onClick={() => mutateAsync(dependencia.id)}
					disabled={isPending || isSuccess}
				>
					{isPending ? (
						<>
							<Loader color='white' size={25} mr={8} />
							{dependenciaActiva ? 'Dando de baja' : 'Reactivando'}
						</>
					) : dependenciaActiva ? (
						'Dar de baja'
					) : (
						'Reactivar'
					)}
				</Button>
			</Flex>
		</Stack>
	);
};
