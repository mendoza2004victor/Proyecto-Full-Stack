# Proyecto Full-Stack: Tours App

## Descripción
Este proyecto es un sistema Full-Stack desarrollado con **NestJS (backend)** y **React (frontend)**. Permite gestionar tours con funcionalidades como:

- Crear, listar, actualizar y eliminar tours.
- Autenticación de usuarios con JWT.
- Conexión a base de datos SQLite (desarrollo).

El frontend se comunica con el backend mediante **Axios**.

---

## Tecnologías utilizadas

**Backend:**
- NestJS
- TypeORM
- SQLite
- JWT para autenticación

**Frontend:**
- React
- Axios
- Tailwind CSS (si aplica)

---

## Estructura del proyecto

mi-proyecto-fullstack/
├─ backend/ # NestJS backend
├─ frontend/ # React frontend
├─ .gitignore
└─ README.md

---

## Instalación y ejecución

### 1. Backend

```bash
cd backend
npm install
npm run start
```

El servidor corre por defecto en http://localhost:3000.´´´ 

### 2. Frontend
cd frontend
npm install
npm start


La aplicación React corre por defecto en http://localhost:3001.

3. Variables de entorno

Backend: .env (opcional) para cambiar el puerto o configuración de la DB.

Frontend: .env con REACT_APP_API_URL=http://localhost:3000 para apuntar al backend.

Uso

Levantar el backend (npm run start).

Levantar el frontend (npm start).

Abrir http://localhost:3001 en el navegador.

Realizar login o acceder a rutas protegidas usando JWT.

Gestionar tours (CRUD).

Comandos útiles

Backend:

npm run start:dev → Levantar backend en modo desarrollo con hot reload.

Frontend:

npm start → Levantar frontend.

npm run build → Generar build de producción.

Licencia

Este proyecto está bajo licencia MIT.


---
