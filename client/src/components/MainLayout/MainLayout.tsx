import React from 'react';
import { Link, Outlet, useLocation } from 'react-router';
import classes from './MainLayout.module.css';
import {
	ArchiveIcon,
	BuildingIcon,
	HouseSimpleIcon,
	SwapIcon,
	UserIcon,
	UsersIcon,
} from '@phosphor-icons/react';
import {
	AppShell,
	NavLink,
	Group,
	Burger,
	Divider,
	Stack,
	Box,
	LoadingOverlay,
	Button,
	Paper,
	Center,
	Title,
} from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { useAuth } from '../../hooks/useAuth';
import { LoginForm } from '../../features/home/forms/LoginForm/LoginForm';

type MenuItems =
	| {
			type: 'item';
			key: string;
			to: string;
			icon: React.ReactNode;
			label: string;
	  }
	| {
			type: 'divider';
			key: string;
	  };

const menuItems: MenuItems[] = [
	{
		type: 'item',
		key: '/',
		to: '/',
		icon: <HouseSimpleIcon />,
		label: 'Inicio',
	},
	{
		type: 'item',
		key: '/empleados',
		to: '/empleados',
		icon: <UserIcon />,
		label: 'Empleados',
	},
	{
		type: 'item',
		key: '/dependencias',
		to: '/dependencias',
		icon: <ArchiveIcon />,
		label: 'Dependencias',
	},
	{
		type: 'item',
		key: '/edificios',
		to: '/edificios',
		icon: <BuildingIcon />,
		label: 'Edificios',
	},
	{
		type: 'divider',
		key: 'divider',
	},
	{
		type: 'item',
		key: '/lista-de-empleados',
		to: '/lista-de-empleados',
		icon: <UsersIcon />,
		label: 'Lista de Empleados',
	},
	{
		type: 'item',
		key: '/historial-de-traslados',
		to: '/historial-de-traslados',
		icon: <SwapIcon />,
		label: 'Historial de Traslados',
	},
];

export const MainLayout = () => {
	const location = useLocation();
	const [opened, { toggle, close }] = useDisclosure();
	const { useGetUserQuery, useLogoutMutation } = useAuth();
	const { isLoading: currentUserIsLoading, data: currentUserData } = useGetUserQuery();
	const { mutateAsync, isPending: logoutIsPending } = useLogoutMutation();

	if (currentUserIsLoading && !currentUserData) {
		return (
			<Box
				style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}
			>
				<LoadingOverlay visible={true} overlayProps={{ bg: 'blue.0' }} />
			</Box>
		);
	} else if (!currentUserIsLoading && !currentUserData) {
		return (
			<Box>
				<Center style={{ height: '100dvh' }}>
					<Paper withBorder shadow='sm' p={22}>
						<Title c='blue.8' order={3} mb={16}>
							Iniciar sesión
						</Title>
						<LoginForm />
					</Paper>
				</Center>
			</Box>
		);
	}

	return (
		<AppShell
			header={{ height: 60 }}
			navbar={{ width: 300, breakpoint: 'sm', collapsed: { mobile: !opened } }}
			padding='md'
		>
			<AppShell.Header>
				<Group h='100%' px='md'>
					<Burger opened={opened} onClick={toggle} hiddenFrom='sm' size='sm' />
					Examen Diaz Aimar Federico
				</Group>
			</AppShell.Header>
			<AppShell.Navbar p='md'>
				<Stack gap={8} h={'100%'} justify='space-between'>
					<Stack gap={8}>
						{menuItems.map((item) => {
							if (item.type === 'item') {
								return (
									<NavLink
										className={classes.navLink}
										component={Link}
										variant='filled'
										to={item.to}
										label={item.label}
										leftSection={item.icon}
										key={item.key}
										active={item.key === location.pathname}
										onClick={() => close()}
									/>
								);
							} else {
								return <Divider my='md' key='divider' />;
							}
						})}
					</Stack>
					<Button fullWidth onClick={() => mutateAsync()} disabled={logoutIsPending}>
						Cerrar Sesion
					</Button>
				</Stack>
			</AppShell.Navbar>
			<AppShell.Main>
				<Outlet />
			</AppShell.Main>
		</AppShell>
	);
};
