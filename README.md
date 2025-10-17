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

### Colección de POSTMAN

- Se agregó al repositorio la colección de POSTMAN para testear la API. Para utilizarse, se deberá crear una variable de entorno dentro de POSTMAN llamada "backend_url" con valor "http://localhost:8000/"

### Documentación

- Se agregó al repositorio la documentación de los endpoints

### Tecnologías principales utilizadas 

#### Cliente 

- [Mantine](https://mantine.dev/) como librería de componentes
- [react-hook-form](https://react-hook-form.com/) para el estado de los formularios, con [joi](https://joi.dev/) para la validación de los mismos
- [@tanstack/react-query](https://tanstack.com/query/latest) para el manejo global de estados asíncronos y [@tanstack/react-table](https://tanstack.com/table/latest) para el diseño de tablas

#### Servidor

- [joi](https://joi.dev/) para la validación del body de las peticiones
- [MikroORM](https://mikro-orm.io/) para la creación de los modelos, migraciones, consultas, etc.
- [cookie-session](https://expressjs.com/en/resources/middleware/cookie-session.html) de express js, para agregar autenticación al deploy (disponible en la rama `deploy`)