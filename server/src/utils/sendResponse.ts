import { Response } from 'express';

interface SendResponseOptions {
	res: Response;
	data?: any;
	error?: string | null;
	validationErrors?: Array<any> | null;
	status?: number;
}

export const sendResponse = ({
	res,
	data = null,
	error = null,
	validationErrors = null,
	status = 200,
}: SendResponseOptions) => {
	return res.status(status).json({
		data,
		error,
		validationErrors,
	});
};
