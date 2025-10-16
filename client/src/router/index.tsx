import { BrowserRouter, Route, Routes } from 'react-router';
import { HomePage } from '../features/home/pages/HomePage/HomePage';
import { MainLayout } from '../components/MainLayout/MainLayout';
import { EmpleadosPage } from '../features/empleado/pages/EmpleadosPage/EmpleadosPage';
import { ModalsProvider } from '@mantine/modals';
import { DependenciasPage } from '../features/dependencias/pages/DependenciasPage/DependenciasPage';
import { EdificiosPage } from '../features/edificios/pages/EdificiosPage/EdificiosPage';

const AppRouter = () => {
	return (
		<BrowserRouter>
			<ModalsProvider>
				<Routes>
					<Route element={<MainLayout />}>
						<Route path='/' element={<HomePage />} />
						<Route path='/empleados' element={<EmpleadosPage />} />
						<Route path='/dependencias' element={<DependenciasPage />} />
						<Route path='/edificios' element={<EdificiosPage />} />
						<Route path='/lista-de-empleados' element={'lista-de-empleados'} />
						<Route path='/historial-de-traslados' element={'historial-de-traslados'} />
					</Route>
				</Routes>
			</ModalsProvider>
		</BrowserRouter>
	);
};

export default AppRouter;
