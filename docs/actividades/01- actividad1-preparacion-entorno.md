# Actividad 1: preparación del entorno y estructura base

## 1. Presentación de la actividad

Prepararéis un mini-proyecto individual que seguirá evolucionando en las siguientes actividades. El objetivo inicial será disponer de un entorno local funcional con frontend y backend separados:

```text
mi-proyecto/
├── backend/   # Laravel; más adelante, API REST
├── frontend/  # React + TypeScript + Tailwind CSS
└── docs/      # Evidencias y documentación del trabajo
```

El mini-proyecto será un **gestor de tareas**: en actividades posteriores crearéis una lista de tareas, podréis añadirlas, completarlas y eliminarlas, y mostraréis estadísticas de progreso. Podéis consultar [sample.tsx](../old/sample.tsx) como referencia visual y funcional, sin necesidad de copiarlo.

En esta primera actividad solo prepararéis el entorno y mostraréis un «Hello World» con Tailwind. No necesitáis implementar todavía la lista, las acciones ni la API.

Esta actividad es individual. Aunque el proyecto final se desarrollará en equipo, cada persona debe preparar su propio entorno y validar que puede trabajar de forma independiente.

## 2. Objetivos

Al finalizar, deberéis ser capaces de:

- Preparar las herramientas necesarias para desarrollar una aplicación Laravel y React.
- Crear una estructura de proyecto separada para cliente y servidor.
- Configurar Laravel para conectarse a una base de datos MySQL.
- Ejecutar y comprobar frontend y backend por separado.
- Guardar la configuración local sin publicar credenciales.
- Documentar el proceso, las comprobaciones y los problemas encontrados.
- Organizar una entrega en GitHub con información suficiente para reproducir el entorno.

## 3. Requisitos previos

Antes de empezar, consultad la presentación de la guía de instalación del entorno y preparad:

- PHP compatible con Laravel.
- Composer.
- Laravel CLI.
- Node.js en una versión LTS compatible con Vite.
- npm.
- MySQL o MariaDB, preferentemente MySQL.

## 4. Tareas obligatorias

### Tarea 1. Crear el repositorio

1. Crear un repositorio "CSI_26_27_" y el nombre y apellidos de cada uno.
2. Usaremos "casi" Gitflow (master y develop como ramas de producción y desarrollo, y features para cada actividad incluyendo ésta primera). 
3. Al empezar una actividad, cread una rama "features/ActividadX" (X=número de la actividad). Por ejemplo, esta primera sería "features/Actividad1".
4. Todos los commits de la actividad van a esa rama. 
5. Una vez terminada la actividad, hacemos pull request a develop y a master. PERO NO LA CERRAMOS. Ésta sería la principal diferencia con Gitflow.

```text
mi-proyecto/
├── backend/
├── frontend/
```

1. Añadir un archivo `README.md` en la raíz con:
   - Nombre del proyecto.
   - Descripción breve.
   - Tecnologías utilizadas.
   - Estructura del repositorio.
   - Requisitos previos.
   - Comandos de arranque.
   - Procedimiento para configurar el entorno.

2. Crear el repositorio local y subir el progreso inicial al remoto.

### Tarea 2. Instalar y comprobar las herramientas

Desde una terminal nueva, ejecutad y registrad el resultado de:

```powershell
php -v
composer --version
laravel --version
node -v
npm -v
mysql --version
git --version
```

Si una herramienta no está disponible en `PATH`, resolved el problema antes de crear el proyecto.

### Tarea 3. Crear el backend Laravel

Crear el proyecto Laravel dentro de la carpeta  `backend/`.
Comprobar la instalación con:

```powershell
cd backend
php artisan --version
```

Laravel se utilizará como API; React será el frontend independiente.

### Tarea 4. Crear la base de datos

Crear una base de datos mySQL para el proyecto siguiendo las instrucciones de la presentación. Configurar `backend/.env` con las variables `DB_*`.
Ejecutar:

```powershell
php artisan migrate
```

No utilicéis la cuenta `root` de MySQL en la aplicación. No subáis `backend/.env` ni credenciales a Git. Comprobad que se han hecho las migraciones en el proyecto, y que se han creado las tablas en la BBDD.

### Tarea 5. Crear el frontend React

Crear el proyecto dentro de `frontend/` con la plantilla React y TypeScript siguiendo las instrucciones.

Podéis utilizar el mismo código de prueba indicado en la guía de instalación.

### Tarea 6. Arrancar y verificar las aplicaciones

Desde dos terminales independientes:

```powershell
cd backend
php artisan serve
```

```powershell
cd frontend
npm run dev
```

Después:

1. Abrir el frontend en la dirección que indique Vite.
2. Confirmar que la vista de prueba utiliza los estilos de Tailwind.
3. Confirmar que Laravel responde desde `http://127.0.0.1:8000`.
4. Ejecutar desde `frontend/`:

```powershell
npm run build
```

No es necesario integrar todavía React con Laravel. Esta actividad solo requiere preparar la comunicación futura y validar que las dos aplicaciones arrancan.

### Tarea 7. Modificar La App de React
Modificar la App inciial de React para que muestre el texto "Hello World" utilizando al menos una classname de Tailwind.

### Tarea 8. Crear el informe de comprobación

Dentro de `docs/` crearéis `actividad1-comprobaciones.md` con:

1. Capturas de pantalla o enlaces a evidencias.
2. Problemas encontrados y solución aplicada.
3. Comandos utilizados.

No incluyáis contraseñas ni rutas privadas innecesarias en el informe.

## 5. Entrega

Realizaréis una entrega en GitHub que incluya:

- Commit final identificable.
- Enlace al repositorio.
- Estructura completa con frontend y backend.
- Migraciones iniciales realizadas.
- Frontend compilable.
- Backend operativo.
- `README.md` actualizado.
- Informe `docs/actividad1-comprobaciones.md`.

Antes de entregar, comprobad:

- [ ] El repositorio contiene las carpetas `backend/`, `frontend/` y `docs/`.
- [ ] Laravel arranca con `php artisan serve`.
- [ ] MySQL recibe la conexión de Laravel y `php artisan migrate` termina sin errores.
- [ ] React arranca con `npm run dev`.
- [ ] Tailwind muestra estilos visibles.
- [ ] `npm run build` genera `frontend/dist/`.
- [ ] No se han subido `.env`, credenciales, `vendor/`, `node_modules/` ni `dist/`.
- [ ] El `.gitignore` excluye los archivos indicados.
- [ ] El README permite reproducir el entorno.
- [ ] La documentación incluye evidencias y resolución de incidencias.

## 6. Criterios de evaluación

Esta actividad evalúa principalmente los siguientes criterios de los RAs:

| Módulo y RA | CCEE | Evidencia observable |
|---|---|---|
| DWS RA5 | b, e, h | Separación del cliente y el servidor, configuración y documentación |
| DWS RA6 | b, g | Conexión de Laravel con MySQL y comprobación documentada |
| PI RA3 | a, b, d, e, f, h | Secuencia de tareas, recursos, procedimiento, riesgos y documentación |
| PI RA4 | c, d, e | Registro de incidencias, cambios y documentación de seguimiento |

Los criterios completos están definidos en [docs/RAS.md](../RAS.md).

## 7. Rúbrica

La nota se calculará sobre 100 puntos. Los niveles tienen este significado:

- **4. Sobresaliente:** cumplimiento completo, reproducible y bien documentado.
- **3. Avanzado:** cumplimiento completo, con errores menores o documentación suficiente.
- **2. Básico:** requisito cumplido parcialmente o con incidencias resueltas parcialmente.
- **1. Inicial:** existe algún intento, pero el resultado no es reproducible o presenta fallos importantes.
- **0. No realizado:** no existe evidencia o la entrega contiene datos incorrectos.

| CCEE evaluado | Evidencia esperada | 4 puntos | 3 puntos | 2 puntos | 1 punto | 0 puntos | Peso |
|---|---|---|---:|---:|---:|---:|---:|
| DWS5-b | Uso y explicación de Laravel, React, Vite y Tailwind como piezas separadas | Arquitectura clara, responsabilidades correctas y separación funcional completa | Arquitectura correcta con explicación breve | Separación parcial o explicación incompleta | Estructura confusa o mezcla sin justificar | No separa las aplicaciones | 15 |
| DWS5-e | Parámetros de configuración y variables de entorno | `.env.example`, `.env` local y `.gitignore` correctos; ninguna credencial expuesta | Configuración funcional y documentación suficiente | Configuración funcional solo en el equipo local | Configuración incompleta o documentación insuficiente | No configura ni protege los parámetros | 15 |
| DWS5-h | Prueba y documentación del entorno | Evidencias completas, comandos y resolución clara de incidencias | Evidencias suficientes y documentación clara | Algunas evidencias o explicación incompleta | Documentación mínima y escasa trazabilidad | No hay pruebas ni documentación | 10 |
| DWS6-b | Conexión de Laravel con MySQL | Base de datos, usuario y migraciones configurados y verificables | Conexión y migración correctas | Conexión parcial o corrección tras incidencias | Conexión o migración con fallos persistentes | No existe conexión con MySQL | 15 |
| DWS6-g | Comprobación de la configuración de datos | Migraciones, comprobación y evidencias documentadas | Migración y comprobación correctas | Evidencia incompleta o resolución limitada | Prueba mínima sin evidencia clara | No prueba ni documenta la conexión | 5 |
| PI3-a | Secuencia de actividades | Orden lógico, dependencias y decisiones registradas | Secuencia clara y reproducible | Secuencia incompleta | Pasos desordenados o sin dependencia | No planifica la ejecución | 5 |
| PI3-b | Recursos y logística | Herramientas, versiones y servicios necesarios definidos | Recursos principales definidos | Recursos incompletos | Recursos confusos | No identifica recursos | 5 |
| PI3-d | Procedimiento de ejecución | README y comprobaciones permiten reproducir la instalación | Procedimiento suficiente | Procedimiento parcial | Procedimiento difícil de reproducir | No existe procedimiento | 5 |
| PI3-e | Riesgos y medios | Riesgos relevantes, incidencias y soluciones identificadas | Riesgos e incidencias principales documentados | Algunos riesgos, sin plan completo | Riesgos mencionados sin resolución | No identifica riesgos | 5 |
| PI3-f | Tiempos y trabajo individual | Evidencias de progresión y registro de comprobación | Trabajo individual organizado y verificable | Organización incompleta | Organización mínima | No registra el trabajo | 5 |
| PI3-h | Documentación necesaria | README e informe completo, claro y sin secretos | Documentación completa con pequeños detalles pendientes | Documentación incompleta | Documentación mínima | No entrega documentación | 5 |
| PI4-c | Registro de incidencias | Problema, causa, solución y resultado registrados | Incidencias principales registradas | Registro parcial | Incidencias sin análisis | No registra incidencias | 4 |
| PI4-d | Gestión de cambios | Cambios técnicos importantes registrados y razonados | Cambios principales registrados | Cambios parciales | Cambios sin justificar | No gestiona cambios | 3 |
| PI4-e | Documentación de seguimiento | Evidencias ordenadas y verificables | Evidencias suficientes | Evidencias incompletas | Evidencias aisladas | No aporta evidencias | 3 |

### Conversión a nota

1. Cada fila se puntúa entre 0 y 4 según el nivel alcanzado.
2. La puntuación de cada fila se calcula como `nivel alcanzado / 4 × peso`.
3. La puntuación máxima es 100.
4. Se considera superada la actividad con al menos 60 puntos y ningún criterio obligatorio de secreto, configuración o ejecución con 0 puntos.

Los criterios obligatorios son:

- Protección de secretos.
- Conexión de Laravel con MySQL.
- Arranque de React.
- Arranque de Laravel.
- Compilación del frontend.
- Entrega en Git y documentación reproducible.
