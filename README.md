# Salita de Estar - Galería Web

Aplicación web desarrollada con **PHP, MySQL, HTML, CSS y JavaScript** para la gestión y visualización de una galería de imágenes.

## Descripción

**Salita de Estar** es una aplicación web tipo galería en la que los usuarios pueden explorar diferentes publicaciones fotográficas organizadas visualmente.  
El proyecto incluye una página principal con diseño atractivo, una sección de galería, filtros de búsqueda y una estructura preparada para trabajar con base de datos MySQL mediante PHP.

Este proyecto está desarrollado para ejecutarse en un entorno local con **XAMPP**, utilizando **Apache**, **MySQL** y **phpMyAdmin**.

## Capturas del proyecto

### Página principal

![Página principal del proyecto](capturas/inicio.png)

### Galería de imágenes

![Galería de imágenes](capturas/galeria.png)

## Funcionalidades principales

- Página principal con diseño visual.
- Galería de imágenes organizada mediante tarjetas.
- Filtro de búsqueda por título o palabra clave.
- Filtro por categoría.
- Ordenación por precio.
- Ordenación por fecha.
- Navegación entre secciones.
- Gestión de imágenes y datos mediante PHP y MySQL.
- Base de datos incluida en archivo `.sql`.

## Tecnologías utilizadas

- HTML5
- CSS3
- JavaScript
- PHP
- MySQL
- XAMPP
- phpMyAdmin
- Git
- GitHub

## Estructura del proyecto

```text
L25_GestionGaleria/
├── assets/
├── css/
├── js/
├── php/
├── uploads/
├── capturas/
│   ├── inicio.png
│   └── galeria.png
├── index.html
├── README.md
└── salita_de_estar.sql
```

## Instalación y ejecución

Para ejecutar el proyecto en local, sigue estos pasos:

### 1. Clonar el repositorio

```bash
git clone https://github.com/JavierDominguezSabido/gestion-galeria-php-mysql.git
```

### 2. Copiar el proyecto en XAMPP

Copia la carpeta del proyecto dentro de:

```text
C:\xampp\htdocs\
```

### 3. Iniciar XAMPP

Abre XAMPP e inicia los servicios:

```text
Apache
MySQL
```

### 4. Importar la base de datos

1. Entra en phpMyAdmin desde el navegador:

```text
http://localhost/phpmyadmin
```

2. Crea una base de datos.
3. Importa el archivo:

```text
salita_de_estar.sql
```

### 5. Abrir el proyecto

Una vez copiado el proyecto en `htdocs`, abre en el navegador:

```text
http://localhost/L25_GestionGaleria/
```

## Base de datos

El proyecto incluye el archivo:

```text
salita_de_estar.sql
```

Este archivo contiene la estructura necesaria para importar la base de datos en MySQL mediante phpMyAdmin.

## Objetivo del proyecto

El objetivo de este proyecto es practicar el desarrollo de una aplicación web completa utilizando tecnologías de frontend y backend, incluyendo:

- Maquetación con HTML y CSS.
- Interactividad con JavaScript.
- Conexión con base de datos mediante PHP.
- Organización de archivos en un proyecto web.
- Uso de MySQL y phpMyAdmin.
- Publicación del código en GitHub.

## Autor

**Francisco Javier Domínguez**  
Desarrollador Junior