

PROYECTO INTERMODULAR 

Preparar el entorno: Laravel, React y MySQL 

Configura el repositorio, las herramientas y las dos aplicaciones paso a paso. 

```
Desarrollo de Aplicaciones Web, segundo // Sergio Montes Repiso
```



ESTRUCTURA 

#### Un repositorio, dos aplicaciones 

Todo el proyecto vive en un único repositorio de GitHub, con carpetas separadas para cada parte. 

mi-proyecto/ ├── backend/   # API REST en Laravel └── frontend/  # React con TypeScript y Tailwind CSS 

REPOSITORIO EN GITHUB 

mi-proyecto (el nombre de vuestro proyecto) backend 

API REST desarrollada con Laravel 

###### GitHub Actions 

Comprueba y despliega cada carpeta por separado. 

###### Despliegue flexible 

Así GitHub Actions puede ejecutar las comprobaciones de cada carpeta y desplegar cada aplicación por separado. 

###### frontend 

React, TypeScript y Tailwind CSS 

Otros (Docs, etc.) 

ACUERDO INICIAL 

## Versiones de referencia que acordará el equipo 

```
BACKEND
```

Laravel 13 

Sobre PHP 8.5 para la API REST. 

```
BASE DE DATOS
```

MySQL 8.4 

Rama LTS estable en local. 

```
FRONTEND · VITE
```

# Node LTS 

20.19+ o 22.12+, requisito de Vite. 



```
El tutor confirma las versiones comunes del grupo antes de empezar.
```

HERRAMIENTAS BASE 

###### Instalar PHP, Composer y Laravel 

Aunque tengamos PHP ya instalado con Xampp, vamos a usar nuestro PHP propio por separado para Laravel. 

php -v 

composer --version laravel --version 

node -v 

npm -v 

Lo normal es que os funcione todo menos Laravel, y si no habéis instalado nunca composer, os falle también composer. Los siguientes pasos serán instalr nuestra versión de HP fuera de Xampp con Composer, y luego Laravel. 

Como alternativa podéis usar  "Laravel Herd", que es una app que simplifica todo. Y, por si acaso, auqnue tengáis composer instalado, ejecutad: 

composer self-update 



```
Abre una PowerShell nueva tras instalar
las herramientas para cargar el PATH.
```

##### NOVEDAD Un flujo más directo con el CLI de Laravel 

- **01** Paso 1: PHP 8.5 y Composer con php.new 

En macOS, Linux o Windows. En Windows, ejecuta PowerShell como administrador. Para el comando de PowerShell, consulta la guía oficial de instalación de Laravel: **<u>laravel.com/docs/13.x/installation</u>** 

**02** Paso 2: instalar el CLI de Laravel En macOS o Linux, ejecuta: 

curl -fsSL https://laravel.com/install.sh | sh 

En windows: 

powershell -ExecutionPolicy Bypass -c "irm https://laravel.com/install.ps1 | iex" 

El binario laravel queda en ~/.laravel/bin (en Windows, %USERPROFILE%\.laravel\bin) y se añade solo al PATH. 

###### ERROR COMÚN 

## Antes de crear vuestro proyecto laravel 

Hay una serie de parámetros que necesita tener vuestro php.ini para que composer y/o laravel CLI realicen la instalación del proyecto correctamente. 

1. Ejecutad php --ini y buscad la línea “Loaded Configuration File”. 

###### SOLUCIÓN 

###### Parámetros que se necesitan: 

   1. extension=mbstring 

   2. extension=openssl 

   3. extension=fileinfo 

   4. extension=zip 

   5. extension=curl 

   6. extension=pdo_mysql 

   7. extension=pdo_sqlite 

2. Abrid ese php.ini y buscad los parámetros que se necesitan y que probablemente están comentados (con ";" delante). 

3. Si están comentados, quitadles el ";". SI no existen en el PHP.ini, incluidlos. 

BACKEND · PASO A PASO Crear el backend con Laravel 



```
Crea el proyecto dentro de
la carpeta raíz mi-
proyecto.
```



Generar la aplicación Laravel: Ejecutad esto en línea de comandos (creará la carpeta "backend" de paso) laravel new backend 





Confirmar la instalación php artisan --version 

Configurar el asistente con estas opciones: PHP 

NO usar Starter Kit 

Blade (Ojo! No React!) 

¿Por qué Blade y no React? Porque nosotros vamos a montar React por nuestro lado. No queremos montar nuestro Frontend dentro del proyecto de Laravel, así que seleccionamos "Blade" , que es el gestor de vistas por defecto de Laravel para no complicar aun más la instalación. 

BACKEND · ARRANCAR 

## Lanzar la aplicación Laravel 

Solo el servidor PHP 

php artisan serve 

Levanta el servidor PHP, normalmente en 127.0.0.1:8000. 

Recomendado: php artisan serve. En este proyecto Laravel es solo el backend (API); el frontend de React va aparte. 

Opción secundaria: para una aplicación completa, con frontend y backend en el mismo proyecto, usad composer run dev. 

composer run dev 

Si alguna vez se quedan más de una instancia sirviendo pueden provocar errores. Para matar todos los servcios de php: 

taskkill /F /IM php.exe 

SERVICIOS LOCALES 

## Un único MySQL local 

Si ya usas XAMPP, ya tienes MySQL instalado. Mantén un solo servidor activo para evitar conflictos. 



Un solo servidor 

Usa el MySQL de XAMPP o una instalación dedicada, nunca ambos a la vez. 



Puerto 3306 libre de choques 

Dos servicios compitiendo por el puerto 3306 impiden que Laravel conecte. 



Node.js en versión LTS 

Instala la rama LTS oficial desde nodejs.org. 

LACONEXIÓN A DATOS 

### Crear la base de datos y conectar Laravel 

Con MySQL iniciado, abrid MySQL Workbench o conectaos al servidor desde la herramienta que hayáis instalado. Ejecutad este SQL para crear una base de datos y un usuario de desarrollo propio: 

###### 1. Base de datos y usuario propio 

2. Configurar backend/.env y migrar 

Crea la base con utf8mb4 y permisos solo para esa base. 

CREATE DATABASE pi2026 CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci; CREATE USER 'pi2026_app'@'localhost' IDENTIFIED BY 'tu_clave_segura'; GRANT ALL PRIVILEGES ON pi2026.* TO 'pi2026_app'@'localhost'; 

DB_CONNECTION=mysql DB_HOST=127.0.0.1 DB_PORT=3306 DB_DATABASE=pi2026 DB_USERNAME=pi2026_app DB_PASSWORD=tu_clave_segura php artisan migrate 

```
Nunca uses root ni subas el archivo .env al repositorio.
```

Si las migraciones se ejecutan sin error, la conexión queda verificada. 

CONFIGURACIÓN 

###### El archivo .env conecta Laravel con la base de datos 

Laravel lee aquí sus ajustes: nombre de la app, host, base de datos, usuario y contraseña. Contiene secretos, así que no se sube al repo. 

Y para crear las tablas, usamos: php artisan migrate 

Lo que sí subimos es una guía sin valores reales: 

.env_example 

Una migración es un archivo de código que describe una tabla de la base de datos: su nombre y sus columnas. Ejecutar los archivos de migración significa que Laravel lee esos archivos y crea las tablas en MySQL según lo que describen. 

Más adelante entraremos en profundidad en php artisan y en las migraciones. 

Por ahora, comprobad que artisan ha creado las tablas users, cache y jobs, y que haya creado los php de migración correspondientes en la carpeta database/migrations  . 

FRONTEND · VITE + REACT 

## Crear el cliente con Vite y React 

React define toda la interfaz de usuario; Laravel sigue actuando únicamente como API. 

###### Crear el proyecto TypeScript e instalar dependencias 

npm create vite@latest frontend 

Seguid los pasos seleccionando React y Typescript, ESLint, "NO" a las devtools. 

###### Comandos principales de Vite 

npm run dev npm run build 

`DESARROLLO ·` npm run dev 

`PRODUCCIÓN ·` npm run build `genera` dist/ 

Ejecuta el servidor local con dev y valida el paquete final en dist/ con build. 



ESTILOS 

##### Añadir Tailwind CSS 

<mark>O</mark> 

Instalad Tailwind y el plugin de Vite 

npm install tailwindcss @tailwindcss/vite 

Dejad la importación en index.css (suele estar en frontend/src/index.css): @import "tailwindcss"; 

Añadid el plugin en frontend/vite.config.ts: 

import react from '@vitejs/plugin-react' import { defineConfig } from 'vite' import tailwindcss from '@tailwindcss/vite' // https://vite.dev/config/ export default defineConfig({ plugins: [ react(), tailwindcss(), ], }) 

```
Con @tailwindcss/vite no necesitas archivos de configuración extra.
```

###### COMPROBACIÓN 

#### Comprueba que Tailwind funciona 

Sustituye el contenido del return en frontend/src/App.tsx por este código de prueba. Guarda el archivo con npm run dev en marcha. 

###### Si funciona 

export default function App() { 

return ( 

<div className="flex min-h-screen items-center justify-center bgslate-900"> 

Verás el fondo gris muy oscuro (bg-slate-900) y un recuadro verde esmeralda centrado con texto blanco en negrita y bordes redondeados. 

<h1 className="rounded-xl bg-emerald-500 px-6 py-4 text-3xl fontbold text-white shadow-lg"> 

¡Tailwind funciona! 

###### Si NO funciona 

Verás un texto normal en negro sobre fondo blanco, es decir, HTML sin estilos. 

</h1> 

</div> 

) 

} 

VERIFICACIÓN 

## Arrancar y comprobar las dos aplicaciones 

```
TERMINAL 1 · BACKEND
```

```
TERMINAL 2 · FRONTEND
```

###### Servidor Laravel 

Cliente Vite + React 

cd backend php artisan serve 

cd frontend npm run dev 

Disponible normalmente en 127.0.0.1:8000. 

Disponible normalmente en localhost:5173. Confirma la compilación con npm run build. 

Debe verse el texto de prueba con estilos Tailwind. Configura CORS cuando añadas las primeras rutas de la API, sin habilitar todos los orígenes. 



```
Cada persona crea su .env local a partir de
.env.example.
```

BUENAS PRÁCTICAS Trabajar en equipo sin sorpresas 

Sí al repositorio Nunca al repositorio composer.lock backend/.env y credenciales package-lock.json vendor/ .env.example node_modules/ 

Acordad desde el inicio las versiones de PHP, Laravel, Node.js y MySQL para todo el grupo. 



