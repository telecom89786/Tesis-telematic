export function errorMiddleware(error, _request, response, _next) {
  const candidateStatus = error.statusCode ?? error.status;
  const status =
    Number.isInteger(candidateStatus) && candidateStatus >= 400 && candidateStatus <= 599
      ? candidateStatus
      : 500;
  const code =
    typeof error.code === 'string'
      ? error.code
      : status === 404
        ? 'NOT_FOUND'
        : status >= 500
          ? 'INTERNAL_SERVER_ERROR'
          : 'HTTP_ERROR';
  const message =
    process.env.NODE_ENV === 'production' && status >= 500
      ? 'Error interno del servidor'
      : typeof error.message === 'string'
        ? error.message
        : 'Error interno del servidor';

  response.status(status).json({ message, code });
}
