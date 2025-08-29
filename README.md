# Intuito - Keycloak

Entorno de **Keycloak** con **PostgreSQL** como base de datos.

---

## Contenido del proyecto

El proyecto incluye los siguientes archivos y carpetas:

- `dockerfile`: Imagen personalizada de Keycloak v26.3.2 con soporte para temas declarativos.
- `docker-compose.development.yaml`: Configuración de Docker Compose para levantar Keycloak y PostgreSQL en desarrollo.
- `.env`: Variables de entorno necesarias para la configuración de la base de datos y Keycloak.
- `themes/intuito/`: Carpeta con los archivos FTL (FreeMarker) para personalizar las páginas de autenticación:
  - Login
  - Registro
  - OTP
  - Mensaje de éxito
- `realm-export.json`: Exportación del realm de Keycloak.

---

## Pasos para levantar el entorno

1. **Construir la imagen de Keycloak personalizada**:

```bash
docker build -t intuito_custom_keycloak .
```

2. **Levantar los contenedores con Docker Compose**:

```bash
docker compose -f docker-compose.development.yaml up -d
```

Esto levantará:

- PostgreSQL en el contenedor `intuito_postgres_keycloak`.
- Keycloak en el contenedor `intuito_keycloak`.

---

## Acceso a Keycloak

- URL del Admin Console: [http://127.0.0.1:8080](http://127.0.0.1:8080)
- Usuario: `admin`
- Contraseña: `admin`

---

## Credenciales de la base de datos

La base de datos utilizada es PostgreSQL, configurada según `.env`:

- Nombre: `keycloak`
- Usuario: `root`
- Contraseña: `root`
- Puerto: `5432`

---

## Personalización de temas

Los temas personalizados se encuentran en `themes/intuito/`. Para aplicar cambios:

1. Reemplaza los archivos FTL.
2. Reconstruye la imagen de Keycloak.
3. Reinicia los contenedores.

---

## Notas adicionales

- El proyecto está configurado para desarrollo (`start-dev`) y expone Keycloak en el puerto 8080.
- La base de datos utiliza un volumen persistente `intuito_postgres_keycloak_data`.

---
