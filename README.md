# PokéTienda TCG

Aplicación web full-stack para visualizar y explorar un catálogo de cartas Pokémon TCG. El proyecto permite consultar cartas almacenadas en PostgreSQL, buscar por nombre, filtrar por tipo y visualizar información como PSA, stock, precio e imagen.

> Proyecto desarrollado con fines educativos y de portafolio. Pokémon y sus marcas relacionadas pertenecen a sus respectivos propietarios.

## Características

- Pantalla de bienvenida con acceso al catálogo.
- Catálogo responsive de cartas Pokémon.
- Búsqueda dinámica por nombre.
- Filtro por tipo de Pokémon.
- Visualización de PSA, stock, precio e imagen.
- Sección de novedades con las últimas cartas del catálogo.
- Navegación por secciones: Inicio, Cartas, Novedades, Acerca de Nosotros y Contacto.
- Botón flotante para volver al inicio de la página.
- API REST desarrollada con Express.
- Persistencia de datos con PostgreSQL.
- Consultas SQL parametrizadas para los filtros.
- Pruebas básicas de frontend y backend.

## Tecnologías

### Frontend

- React 19
- Bootstrap 5
- JavaScript
- CSS
- React Testing Library
- Create React App

### Backend

- Node.js
- Express
- PostgreSQL
- `pg`
- CORS
- Jest
- Supertest

## Estructura del proyecto

```text
EV3-/
├── backend/
│   ├── tests/
│   │   └── cartas.test.js
│   ├── index.js
│   ├── package.json
│   └── package-lock.json
│
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── BotonArriba.jsx
│   │   │   ├── Buscador.jsx
│   │   │   ├── Header.jsx
│   │   │   └── PaginaInicio.jsx
│   │   ├── tests/
│   │   │   └── Buscador.test.jsx
│   │   ├── App.jsx
│   │   ├── index.jsx
│   │   └── style.css
│   ├── package.json
│   └── package-lock.json
│
├── tablas.sql
├── .gitignore
└── README.md
```

## Base de datos

El proyecto utiliza PostgreSQL y una base de datos llamada `pokedb`.

La tabla principal es `cartas`:

```sql
CREATE TABLE cartas (
  id SERIAL PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  tipo VARCHAR(50) NOT NULL,
  psa VARCHAR(10),
  cantidad INT NOT NULL,
  valor NUMERIC(10,2) NOT NULL,
  imagen TEXT
);
```

El archivo `tablas.sql` contiene la creación de la tabla y datos iniciales para poblar el catálogo.

## API REST

El backend se ejecuta por defecto en:

```text
http://localhost:5000
```

### Obtener todas las cartas

```http
GET /cartas
```

### Buscar cartas por nombre

```http
GET /cartas?nombre=pikachu
```

La búsqueda no distingue entre mayúsculas y minúsculas y permite coincidencias parciales.

### Filtrar cartas por tipo

```http
GET /cartas?tipo=Fuego
```

### Obtener tipos disponibles

```http
GET /tipos
```

Respuesta de ejemplo:

```json
[
  { "tipo": "Agua" },
  { "tipo": "Fuego" },
  { "tipo": "Normal" }
]
```

## Instalación

### Requisitos

Antes de comenzar necesitas:

- Node.js
- npm
- PostgreSQL
- Git

### 1. Clonar el repositorio

```bash
git clone TU_URL_DEL_REPOSITORIO
cd EV3-
```

### 2. Crear la base de datos

Crea una base de datos PostgreSQL llamada:

```text
pokedb
```

Luego ejecuta el archivo `tablas.sql` sobre esa base de datos para crear la tabla `cartas` e insertar los datos iniciales.

Por ejemplo:

```bash
psql -U postgres -d pokedb -f tablas.sql
```

> Si PostgreSQL está utilizando un puerto distinto de `5432`, agrega `-p PUERTO` al comando.

### 3. Configurar la conexión del backend

Actualmente la conexión a PostgreSQL se configura en `backend/index.js`.

Asegúrate de que los valores coincidan con tu instalación local:

```js
const pool = new Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'pokedb',
  password: 'TU_PASSWORD',
  port: 5433,
});
```

> El puerto `5433` corresponde a la configuración actual del proyecto. Puedes cambiarlo según tu entorno.

### 4. Instalar y ejecutar el backend

```bash
cd backend
npm install
npm start
```

El servidor quedará disponible en:

```text
http://localhost:5000
```

### 5. Instalar y ejecutar el frontend

Abre otra terminal:

```bash
cd frontend
npm install
npm start
```

La aplicación quedará disponible normalmente en:

```text
http://localhost:3000
```

## Pruebas

### Backend

El backend utiliza Jest y Supertest.

```bash
cd backend
npm test
```

Actualmente se comprueba, entre otras cosas, que `GET /cartas` responda correctamente.

### Frontend

El frontend utiliza React Testing Library.

```bash
cd frontend
npm test
```

Se incluye una prueba del componente de búsqueda para verificar que el usuario pueda escribir y que se ejecute la función correspondiente.

## Funcionamiento

El frontend consulta la API del backend para obtener las cartas y los tipos disponibles.

```text
React
  │
  │ HTTP
  ▼
Express API :5000
  │
  │ SQL
  ▼
PostgreSQL
  └── pokedb
      └── cartas
```

Al cargar el catálogo, React solicita todas las cartas a `GET /cartas`. Cuando el usuario escribe en el buscador se utiliza el parámetro `nombre`, y cuando selecciona un tipo se consulta el parámetro `tipo`.

## Diseño responsive

El catálogo adapta el número de columnas y el tamaño de las imágenes según el ancho de pantalla. Las tarjetas incluyen animaciones al pasar el cursor y la pantalla de inicio utiliza un diseño tipo glassmorphism.

## Capturas

### Pantalla de inicio

![Pantalla de inicio de PokéTienda TCG](docs/screenshots/landing.png)

### Catálogo de cartas

![Catálogo de cartas Pokémon](docs/screenshots/catalogo.png)

### Vista completa

![Vista completa de PokéTienda TCG](docs/screenshots/pagina-completa.png)

### Filtro por tipo

![Filtro por tipo de Pokémon](docs/screenshots/filtro-tipos.png)

## Mejoras futuras

- Mover las credenciales de PostgreSQL a variables de entorno.
- Agregar una página de detalle para cada carta.
- Incorporar carrito de compras.
- Añadir autenticación de usuarios.
- Crear un panel de administración.
- Implementar paginación.
- Agregar manejo de imágenes no disponibles.
- Preparar configuración para despliegue en producción.

## Autor

Desarrollado como proyecto full-stack de práctica y portafolio.

## Licencia

Este proyecto puede incorporar una licencia propia para definir sus condiciones de uso y distribución.

---

**PokéTienda TCG** — catálogo full-stack de cartas Pokémon construido con React, Express y PostgreSQL.
