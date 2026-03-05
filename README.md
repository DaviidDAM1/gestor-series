# Gestor de Series y Películas

Aplicación web cliente-servidor para gestionar series y películas con React (frontend) y PHP + MySQL (backend) en XAMPP.

## Funcionalidades

- Login y registro de usuarios.
- Listado de elementos (series/películas).
- Creación de nuevos elementos.
- Edición de elementos existentes.
- Eliminación de elementos.
- Filtros por título, tipo, estado, género y favoritos.
- Marcado de favoritos.
- Estado vista / no vista.
- Manejo básico de carga y errores.

## Tecnologías usadas

- Frontend: React, React Router, Axios.
- Backend: PHP (API REST), PDO.
- Base de datos: MySQL.
- Entorno: XAMPP.

## Estructura

- `backend/` API PHP (`usuarios.php`, `elementos.php`, `generos.php`, `db.php`).
- `bd/.sql` Script de creación de base de datos y datos de prueba.
- `gestor-series/` Frontend React.

## Instalación y ejecución

### 1) Base de datos

1. Abre phpMyAdmin.
2. Importa `bd/.sql`.
3. Verifica que exista la base `gestor_series_peliculas`.

Usuarios de prueba:
- `admin` / `admin123`
- `user1` / `user123`

### 2) Backend (XAMPP)

1. Copia el proyecto en `htdocs` (ya está en este caso).
2. Inicia Apache y MySQL desde XAMPP.
3. Revisa credenciales en `backend/db.php`.

API base:
- `http://localhost/gestor_series_peliculas/backend`

### 3) Frontend

En `gestor-series/`:

```bash
npm install
npm start
```

La app se abrirá en `http://localhost:3000` (o el siguiente puerto disponible).

## Endpoints principales

- `POST /usuarios.php?accion=login`
- `POST /usuarios.php?accion=register`
- `GET /generos.php`
- `GET /elementos.php`
- `GET /elementos.php/{id}`
- `POST /elementos.php`
- `PUT /elementos.php/{id}`
- `PATCH /elementos.php/{id}`
- `DELETE /elementos.php/{id}`

> Las rutas de `elementos` requieren `user_id` y `rol` como query params para esta versión académica.

## Capturas de pantalla

Añade aquí tus capturas para la entrega:

1. Pantalla de login.
2. Dashboard con listado y filtros.
3. Formulario de alta/edición.
