import { BrowserRouter, Route, Routes } from 'react-router';

const AppRouter = () => {
	return (
		<BrowserRouter>
			<Routes>
				<Route path='/' element={'Homepage'} />
			</Routes>
		</BrowserRouter>
	);
};

export default AppRouter;
