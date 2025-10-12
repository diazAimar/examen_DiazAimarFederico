import { BrowserRouter, Route, Routes } from 'react-router';
import { HomePage } from '../features/home/pages/HomePage/HomePage';
import { MainLayout } from '../components/MainLayout/MainLayout';
import { EmpleadosPage } from '../features/empleado/pages/EmpleadosPage/EmpleadosPage';

const AppRouter = () => {
	return (
		<BrowserRouter>
			<Routes>
				<Route element={<MainLayout />}>
					<Route path='/' element={<HomePage />} />
					<Route path='/empleados' element={<EmpleadosPage />} />
					<Route path='/dependencias' element={'dependencias'} />
					<Route path='/edificios' element={'edificios'} />
					<Route path='/lista-de-empleados' element={'lista-de-empleados'} />
					<Route path='/historial-de-traslados' element={'historial-de-traslados'} />
				</Route>
			</Routes>
		</BrowserRouter>
	);
};

export default AppRouter;
