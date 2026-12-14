import app from './app.js';
import { env } from './config/env.js';

const server = app.listen(env.PORT, () => {
  console.log(`API disponible en http://localhost:${env.PORT}`);
});

function shutdown(signal) {
  console.log(`${signal} recibido; cerrando servidor HTTP.`);
  server.close((error) => {
    if (error) {
      console.error('Error al cerrar el servidor:', error);
      process.exitCode = 1;
    }
  });
}

process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));
