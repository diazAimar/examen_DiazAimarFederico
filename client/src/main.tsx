import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import AppRouter from './router';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import '@mantine/core/styles.css';
import '@mantine/notifications/styles.css';
import 'mantine-datatable/styles.layer.css';
import classes from './main.module.css';
import { Button, createTheme, MantineProvider } from '@mantine/core';
import { Notifications } from '@mantine/notifications';

const queryClient = new QueryClient({
	defaultOptions: {
		queries: {
			staleTime: 1000 * 60 * 5,
			refetchOnWindowFocus: false,
		},
		mutations: {
			retry: 0,
		},
	},
});

export const theme = createTheme({
	respectReducedMotion: true,
	cursorType: 'pointer',
	headings: { fontFamily: 'Gontserrat, sans-serif' },
	fontFamily: 'Hind, sans-serif',
	autoContrast: true,
	defaultRadius: 'sm',
	components: {
		Button: Button.extend({
			styles: {
				root: {
					fontWeight: 500,
				},
			},
			classNames: {
				root: classes.active,
			},
		}),
		InputWrapper: {
			styles: {
				error: {
					fontSize: '14px',
				},
			},
		},
		Modal: {
			styles: {
				title: {
					fontFamily: 'Lora, sans-serif',
					fontSize: '1.2rem',
					fontWeight: 700,
				},
			},
		},
		Alert: {
			styles: {
				title: {
					fontWeight: 600,
				},
			},
		},
	},
});

createRoot(document.getElementById('root')!).render(
	<StrictMode>
		<QueryClientProvider client={queryClient}>
			<MantineProvider defaultColorScheme='auto' theme={theme}>
				<Notifications />
				<AppRouter />
			</MantineProvider>
		</QueryClientProvider>
	</StrictMode>
);
