# Tesis-telematic

## CRM odontológico

Base de un monorepo para la tesis **“Sistema CRM web para la gestión de la atención al cliente en servicios odontológicos”**. Este repositorio contiene infraestructura inicial; todavía no implementa funciones de negocio ni modelos de datos.

## Requisitos

- Node.js LTS y npm
- Docker con Docker Compose

## Inicio rápido

1. Instala las dependencias desde la raíz:

   ```sh
   npm install
   ```

2. Copia `.env.example` a `.env` para PostgreSQL y `backend/.env.example` a `backend/.env`. Mantén las credenciales de `DATABASE_URL` alineadas con `.env` si cambias los valores de PostgreSQL; las demás variables del backend también son obligatorias.

3. Inicia PostgreSQL:

   ```sh
   docker compose up -d
   ```

4. Genera el cliente Prisma y arranca el backend:

   ```sh
   npm run prisma:generate
   npm run dev:backend
   ```

   El servicio estará disponible en `http://localhost:3000`; el endpoint `GET /api/health` devuelve su estado y marca de tiempo.

5. En otra terminal, inicia el frontend:

   ```sh
   npm run dev:frontend
   ```

   Vite servirá la página de inicio en `http://localhost:5173`. La página consulta el endpoint de salud del backend. Configura `VITE_API_URL` en `frontend/.env` si la API usa otra dirección.

## Scripts

Desde la raíz: `npm run dev:backend`, `npm run dev:frontend`, `npm test`, `npm run lint` y `npm run build`.

Desde `backend/` o con `npm run <script> --workspace backend`: `dev`, `start`, `test`, `prisma:generate`, `prisma:migrate`, `prisma:studio`, `lint` y `format`.

Desde `frontend/` o con `npm run <script> --workspace frontend`: `dev`, `build`, `preview` y `lint`.

## Variables de entorno

El backend valida `PORT`, `NODE_ENV`, `DATABASE_URL`, `JWT_SECRET`, `JWT_EXPIRES_IN` y `CORS_ORIGIN` al cargar la aplicación. Las credenciales de ejemplo de PostgreSQL son solo para desarrollo local; reemplázalas y usa un secreto JWT propio, aleatorio y seguro antes de cualquier despliegue. PostgreSQL queda enlazado a `127.0.0.1` por defecto. El frontend usa `VITE_API_URL` como URL base para sus solicitudes.

## Estructura

- `backend/`: API Express, configuración Prisma, middleware, pruebas y directorios reservados para módulos futuros.
- `frontend/`: aplicación React/Vite, rutas, servicios y directorios reservados para componentes y estado futuro.
- `docker-compose.yml`: PostgreSQL local con volumen persistente.

Los directorios `backend/src/modules`, `backend/src/jobs`, `backend/src/utils`, `frontend/src/components`, `frontend/src/hooks` y `frontend/src/context` se mantienen vacíos intencionalmente hasta que se definan los módulos de negocio. `frontend/src/pages` ya contiene la página inicial de estado de la API.
