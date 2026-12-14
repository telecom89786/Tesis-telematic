# Instrucciones para Copilot

- Mantén la separación entre `backend/` y `frontend/` y respeta los módulos ES de JavaScript.
- No añadas modelos Prisma ni lógica de negocio hasta que se soliciten expresamente.
- Valida entradas y variables de entorno con Zod; propaga los errores al middleware central.
- Mantén las pruebas de API en `backend/tests/` con Jest y Supertest.
- Usa componentes React pequeños y llama a la API mediante `frontend/src/services/api.js`.
- Ejecuta las pruebas backend y los scripts de lint/build pertinentes tras los cambios.
- No incluyas secretos ni archivos `.env` en el repositorio.
