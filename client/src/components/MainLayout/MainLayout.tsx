import React, { useState } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router';
import { Layout, Menu, Typography } from 'antd';
import classes from './MainLayout.module.css';
import {
	ArchiveIcon,
	BuildingIcon,
	HouseSimpleIcon,
	SwapIcon,
	UserIcon,
	UsersIcon,
} from '@phosphor-icons/react';

const { Header, Sider, Content } = Layout;

const { Title } = Typography;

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
		<Layout className={classes.layout}>
			<Header className={classes.header}>
				<Title level={1} className={classes.title}>Examen Diaz Aimar Federico</Title>
			</Header>

			<Layout className={classes.main}>
				<Sider
					className={classes.sider}
					collapsible
					collapsed={isCollapsed}
					onCollapse={(value) => setIsCollapsed(value)}
					collapsedWidth={51.5}
				>
					<Menu
						className={classes.menu}
						selectedKeys={[location.pathname]}
						items={menuItems}
						onClick={({ key }) => navigate(key)}
					/>
				</Sider>

				<Content className={classes.content}>
					<Outlet />
				</Content>
			</Layout>
		</Layout>
	);
};
