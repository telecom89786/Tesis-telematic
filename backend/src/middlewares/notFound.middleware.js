export function notFoundMiddleware(_request, _response, next) {
  const error = new Error('Ruta no encontrada');
  error.status = 404;
  error.code = 'NOT_FOUND';
  next(error);
}
