import { Outlet } from 'react-router';
import { Layout } from 'antd';
import classes from './MainLayout.module.css';

const { Content } = Layout;

export const MainLayout = () => {
	return (
		<Layout className={classes.layout}>
			<Content className={classes.content}>
				<Outlet />
			</Content>
		</Layout>
	);
};
