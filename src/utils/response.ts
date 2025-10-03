export const successResponse = (data: any, message = 'Success') => ({
  status: 'success',
  message,
  data,
});
export const errorResponse = (message = 'Error', data: any = null) => ({
  status: 'error',
  message,
  data,
});
