# Preparación del entorno de desarrollo

Guía inicial para preparar un proyecto con **Laravel** como API, **React + TypeScript + Vite** como cliente, **Tailwind CSS** para estilos y **MySQL** como base de datos.

> **Entorno de referencia:** Windows y PowerShell. Los comandos de creación del proyecto son equivalentes en macOS y Linux; instalad allí las herramientas siguiendo los enlaces oficiales de cada sección. Las versiones de las herramientas cambian: consultad los requisitos oficiales antes de instalar y utilizad las mismas versiones acordadas por el equipo.

## 1. Estructura prevista

Se mantendrán el servidor y el cliente como aplicaciones separadas:

```text
mi-proyecto/
├── backend/   # API REST en Laravel
└── frontend/  # Aplicación React con TypeScript y Tailwind CSS
```

Todo dentro de un solo repositorio en github (además de otras carpetas que necesitéis, como ´docs´, etc.).

Además, así GitHub Actions puede ejecutar las comprobaciones de cada carpeta y desplegar cada aplicación por separado. Con Docker, se pueden construir imágenes independientes para backend y frontend, y desplegarlas en Azure Container Apps. Sin docker, sería aun más sencillo con Github Actions.


En esta guía se toma **Laravel 13 y PHP 8.5** como referencia actual, **MySQL 8.4 LTS** para la base de datos y la versión **LTS de Node.js** que cumpla el requisito de Vite (Node.js 20.19+ o 22.12+). Antes de iniciar el proyecto del curso, el tutor confirmará las versiones comunes que se usarán en los equipos.

## 2. Instalar las herramientas

### PHP, Composer y Laravel en Windows

La opción más sencilla para empezar en Windows es [Laravel Herd](https://herd.laravel.com/windows), que incluye PHP, Composer, la CLI de Laravel y herramientas de Node.js. Instaladlo y completad la configuración inicial.

Si preferís instalar las herramientas por separado, seguid la [guía oficial de instalación de Laravel](https://laravel.com/docs/13.x/installation) y la [guía de Composer para Windows](https://getcomposer.org/doc/00-intro.md#installation-windows). Comprobad que la versión de PHP instalada es compatible con la versión de Laravel acordada.

### Node.js y npm

Instalad la versión **LTS** desde [nodejs.org](https://nodejs.org/en/download/). Vite necesita Node.js 20.19+ o 22.12+; revisad los requisitos vigentes en la [guía de Vite](https://vite.dev/guide/).

Abrid una ventana nueva de PowerShell y comprobad las herramientas:

```powershell
php -v
composer --version
laravel --version
node -v
npm -v
```

Si usáis Herd, también podéis comprobar sus versiones de PHP desde la aplicación.

### MySQL

Ya deberíais tener MySQL instalado mediante XAMPP. Utilizad un único servidor MySQL local. Dos servicios intentando usar el puerto 3306 pueden impedir que Laravel se conecte.

## 3. Crear el proyecto Laravel

Desde vuestra carpeta de proyectos:

```powershell
mkdir mi-proyecto
cd mi-proyecto
laravel new backend
```

Seguid las preguntas del instalador. Para esta estructura:

- Seleccionad **MySQL** como base de datos.
- No seleccionéis un starter kit de interfaz: el cliente se creará por separado con React.
- Elegid el framework de pruebas que indique el tutor; si no hay una indicación, podéis mantener la opción predeterminada.

Entrad en la carpeta y confirmad que Laravel se ha creado:

```powershell
cd backend
php artisan --version
```

### Crear la base de datos y configurar Laravel

Con MySQL iniciado, abrid MySQL Workbench o conectaos al servidor desde la herramienta que hayáis instalado. Ejecutad este SQL para crear una base de datos y un usuario de desarrollo propio:

```sql
CREATE DATABASE pi2026
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

CREATE USER 'pi2026_app'@'127.0.0.1'
  IDENTIFIED BY 'elige-una-contrasena-local';

GRANT ALL PRIVILEGES ON pi2026.*
  TO 'pi2026_app'@'127.0.0.1';
```

En `backend/.env`, configurad las variables de conexión con los datos que acabáis de crear:

```dotenv
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=pi2026
DB_USERNAME=pi2026_app
DB_PASSWORD=elige-una-contrasena-local
```

No uséis la cuenta `root` en la aplicación. La contraseña del ejemplo es solo un marcador: cambiadla por una contraseña local y **no compartáis ni subáis el archivo `.env` al repositorio**.

Ejecutad las migraciones iniciales para comprobar la conexión:

```powershell
php artisan migrate
```

Si el comando termina correctamente, Laravel ha conectado con MySQL y ha creado las tablas iniciales. La configuración de MySQL para Laravel se explica en la [documentación oficial de bases de datos](https://laravel.com/docs/13.x/database).

## 4. Crear React con TypeScript y añadir Tailwind CSS

**Vite** es la herramienta que permite ejecutar el frontend durante el desarrollo y preparar sus archivos para publicarlos. Con `npm run dev` inicia un servidor local y actualiza la aplicación al guardar cambios; con `npm run build` genera en `dist/` los archivos optimizados del sitio. React define la interfaz, Vite gestiona este flujo y Laravel continúa siendo el backend y la API.

Volved a la carpeta `mi-proyecto` y cread el cliente con la plantilla de React y TypeScript de Vite:

```powershell
cd ..
npm create vite@latest frontend -- --template react-ts
cd frontend
npm install
```

Instalad Tailwind CSS y su plugin oficial para Vite:

```powershell
npm install tailwindcss @tailwindcss/vite
```

En `frontend/vite.config.ts`, conservad el plugin de React generado por Vite y añadid Tailwind CSS:

```typescript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
})
```

En la hoja CSS que importa `frontend/src/main.tsx` (normalmente `frontend/src/index.css`), dejad esta directiva:

```css
@import "tailwindcss";
```

Para comprobar la instalación, usad temporalmente una clase de Tailwind en el componente principal, por ejemplo:

```tsx
export default function App() {
  return <h1 className="text-3xl font-bold underline">Entorno preparado</h1>
}
```

La instalación sigue la [guía oficial de Tailwind CSS para Vite](https://tailwindcss.com/docs/installation/using-vite).

## 5. Arrancar y comprobar las dos aplicaciones

Abrid **dos terminales** desde la carpeta que contiene `mi-proyecto`.

En la primera, arrancad Laravel:

```powershell
cd mi-proyecto/backend
php artisan serve
```

El servidor queda disponible normalmente en `http://127.0.0.1:8000`.

En la segunda, arrancad Vite:

```powershell
cd mi-proyecto/frontend
npm run dev
```

Abrid la dirección que indique Vite, normalmente `http://localhost:5173`. Debe mostrarse el texto de prueba con estilos de Tailwind. Para comprobar también que el cliente compila para producción, ejecutad desde `frontend`:

```powershell
npm run build
```

Al estar frontend y backend en orígenes distintos, el navegador puede bloquear las peticiones del cliente a la API por CORS. La configuración de CORS y la conexión React–Laravel se abordarán cuando se implementen las primeras rutas de la API; no se recomienda resolverlo habilitando todos los orígenes.

## 6. Repositorio y colaboración

- Incluye en Git `composer.lock` y `package-lock.json` para que el equipo instale las mismas dependencias.
- No incluyas `backend/.env`, credenciales, `backend/vendor/` ni `frontend/node_modules/`.
- Cada integrante debe crear su propio `.env` local a partir de `.env.example` y configurar su conexión local.
- Acordad las versiones de PHP, Laravel, Node.js y MySQL antes de empezar a trabajar en equipo.

## 7. Problemas frecuentes

| Síntoma | Comprobación |
|---|---|
| `php`, `composer` o `laravel` no se reconoce | Cerrad y volved a abrir PowerShell. Comprobad que Herd o las herramientas elegidas están instaladas y disponibles en `PATH`. |
| Vite indica que Node.js no es compatible | Comprobad `node -v` e instalad una versión LTS que cumpla los requisitos actuales de Vite. |
| `php artisan migrate` no conecta | Comprobad que MySQL está iniciado, el puerto es correcto y las variables `DB_*` coinciden con la base de datos y el usuario creados. |
| Falta el controlador PDO de MySQL | Aseguraos de que la versión de PHP activa tiene habilitada la extensión `pdo_mysql`; consultad la configuración de PHP o Herd. |
| El puerto está ocupado | Cerrad el servicio que lo está usando o arrancad el servidor en otro puerto; no iniciéis dos servicios MySQL en el mismo puerto. |

## Referencias oficiales

- [Laravel 13: instalación](https://laravel.com/docs/13.x/installation)
- [Laravel 13: configuración de bases de datos](https://laravel.com/docs/13.x/database)
- [Laravel Herd para Windows](https://herd.laravel.com/windows)
- [MySQL Community Server 8.4 LTS](https://dev.mysql.com/downloads/mysql/8.4.html)
- [Node.js: descargas](https://nodejs.org/en/download/)
- [Vite: guía de inicio](https://vite.dev/guide/)
- [Tailwind CSS: instalación con Vite](https://tailwindcss.com/docs/installation/using-vite)
- [Composer: instalación en Windows](https://getcomposer.org/doc/00-intro.md#installation-windows)
