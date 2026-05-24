# Anime List App

Aplicación móvil multiplataforma desarrollada con React Native y Expo para la gestión de una lista de animes. La aplicación permite registrar, visualizar, editar y eliminar animes utilizando almacenamiento local mediante SQLite. Además, incorpora una sección de reseñas y puntuaciones asociadas a cada anime.

## Características

- Registro de nuevos animes
- Listado de animes almacenados
- Visualización de detalle de cada anime
- Edición de información
- Eliminación lógica (soft delete)
- Gestión de reseñas y puntuaciones
- Soporte para imágenes mediante URL
- Navegación con Tabs y Stack
- Almacenamiento local con SQLite

## Tecnologías utilizadas

- React Native
- Expo
- Expo Router
- SQLite
- TypeScript
- GitHub


## Instalación

Clonar el repositorio:

```bash
git clone https://github.com/erickgabriel1254/anime-list-app.git
```

Ingresar al proyecto:

```bash
cd anime-list-app
```

Instalar dependencias:

```bash
npm install
```

Iniciar el proyecto:

```bash
npx expo start
```

## Funcionalidades implementadas

### Gestión de animes
La aplicación permite crear, visualizar, editar y eliminar animes almacenados localmente mediante SQLite.

### Reseñas y puntuaciones
Cada anime cuenta con una sección de reseñas donde es posible registrar opiniones y puntuaciones relacionadas con el anime seleccionado.

### Navegación
Se implementó navegación utilizando Expo Router mediante Tabs y Stack para organizar las pantallas principales y secundarias.

### Componentes reutilizables
Se desarrollaron componentes reutilizables para mejorar la organización y reutilización del código.

### Hook personalizado
Se implementó el hook `useAnimes` para centralizar la lógica relacionada con la gestión de animes.

## Integrantes

- Erick Gabriel
- Ismael Davila