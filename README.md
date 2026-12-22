# Katy-Proyect-BE

## Desarrollo local con Docker

Lo único que hay que instalar es [Docker Desktop](https://www.docker.com/products/docker-desktop/).
No hace falta tener Node, PostgreSQL ni pgAdmin.

Cloná los dos repositorios uno al lado del otro:

```
GitHub/
  Katy-Proyect/       (frontend)
  Katy-Proyect-BE/    (backend, acá está docker-compose.yml)
```

Con Docker Desktop abierto, desde la carpeta `Katy-Proyect-BE`:

```bash
docker compose up
```

La primera vez tarda unos minutos porque descarga todo.

| Qué | Dónde |
|---|---|
| Aplicación | http://localhost:5173 |
| API | http://localhost:3000/api |
| pgAdmin (ver la base) | http://localhost:5050 |
| Mails enviados (códigos de verificación, avisos) | http://localhost:8025 |

- La primera vez se crean las tablas y se cargan datos de prueba. Para entrar al panel:
  `direccion@misionsiniestros.com.ar` / `admin-local` (sólo sirve en la base local).
- pgAdmin no pide login: la base está en **Servers > Katy (local) > Databases > katy**.
- Los mails no le llegan a nadie: quedan todos en la bandeja de http://localhost:8025.
- Los cambios en el código de los dos repositorios se aplican solos, sin reiniciar.

### Comandos útiles

| Para | Comando |
|---|---|
| Apagar (los datos se conservan) | `docker compose down` |
| Ver los logs del backend | `docker compose logs -f backend` |
| Crear una migración | `docker compose exec backend npx prisma migrate dev --name nombre` |
| Volver a los datos de prueba (borra los datos locales) | `docker compose exec backend node prisma/seed.js` |
| Borrar la base local y empezar de cero | `docker compose down -v` |

Después de cambiar dependencias o traer migraciones nuevas: `docker compose restart backend frontend`.

### Configuración opcional (`.env`)

Docker funciona sin `.env`. Creá uno en esta carpeta sólo si necesitás:

- **Subir archivos adjuntos:** completá `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY` y
  `CLOUDINARY_API_SECRET`. Sin eso, la carga de archivos falla.
- **Tener el frontend en otra carpeta:** `FRONTEND_PATH=../otra-carpeta`.

La base de datos y los mails siempre son los locales, aunque el `.env` tenga otros valores.

### Si un puerto está ocupado

Cerrá el programa que lo usa (por ejemplo, un `npm run dev` abierto en los puertos 3000 o 5173).
