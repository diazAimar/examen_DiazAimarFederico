> [!NOTE]
> En esta rama se incorporó un sistema de autenticación de usuarios utilizando cookie-sessions de Express. Esto permite desplegar el proyecto en un VPS con endpoints protegidos mediante un middleware de autenticación.

# Examen Poder Judicial - Diaz Aimar Federico

Proyecto para el exámen del Poder Judicial desarrollado con React TS, NodeJS (Express) y SQLite

## Instructivo instalación/ejecución del exámen:

### Pre-requisitos
- Git
- Node version 20.19+ y npm

### Clonar repositorio
- Clonar el repositorio https://github.com/diazAimar/examen_DiazAimarFederico.git e ingresar a la carpeta `/examen_DiazAimarFederico`
- En caso de no estarlo, situarse en la rama main (`git checkout main`)

### Back end

- Ingresar a la carpeta de servidor (`/server`).
- Instalar las dependencias necesarias con el comando `npm install`
- Una vez instaladas las dependencias, generar y ejecutar las migraciones de la base de datos:
```bash
    npx mikro-orm migration:create
    npx mikro-orm migration:up
```
- Luego de generar y ejecutar las migraciones, correr el comando `npm run dev`.

### Front end

- Ingresar a la carpeta de cliente (`/client`).
- Copiar el archivo `.env.example`, y renombrarlo como `.env`.
- Instalar las dependencias necesarias con el comando `npm install`
- Por ultimo, ejecutar el comando `npm run dev` para inicializar el proyecto.
- Ingresar al proyecto: http://localhost:5173
