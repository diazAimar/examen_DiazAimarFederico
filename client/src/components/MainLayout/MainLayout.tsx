import React, { useState } from 'react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router';
import classes from './MainLayout.module.css';
import {
	ArchiveIcon,
	BuildingIcon,
	HouseSimpleIcon,
	SwapIcon,
	UserIcon,
	UsersIcon,
} from '@phosphor-icons/react';
import { AppShell, NavLink, Group, Burger, Text, Divider, Stack } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';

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

export const MainLayout = () => {
	const [isCollapsed, setIsCollapsed] = useState<boolean>(false);
	const location = useLocation();
	const navigate = useNavigate();
	const [opened, { toggle }] = useDisclosure();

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
				<Stack gap={8}>
					{menuItems.map((item) => {
						if (item.type === 'item') {
							return (
								<NavLink
									className={classes.navLink}
									component={Link}
									to={item.to}
									label={item.label}
									leftSection={item.icon}
									key={item.key}
									active={item.key === location.pathname}
								/>
							);
						} else {
							return <Divider my='md' key='divider' />;
						}
					})}
				</Stack>
			</AppShell.Navbar>
			<AppShell.Main>
				<Outlet />
			</AppShell.Main>
		</AppShell>
	);
};
