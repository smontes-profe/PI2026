<!-- Adaptación a tareas: enunciado, pruebas y rúbrica de persistencia en una tabla. -->
# Actividad 5: persistencia con Laravel, Eloquent y MySQL

## 1. Presentación y objetivos

Prepararéis la persistencia del gestor de tareas individual: diseñaréis una tabla, crearéis una migración y un modelo Eloquent y comprobaréis operaciones CRUD sobre datos de prueba.

Trabajad en Laravel y una **base MySQL local de desarrollo**. Conservad el frontend de la Actividad 4 con sus datos locales. La API REST llegará en la Actividad 6 y la conexión con React en la Actividad 8; no las implementéis todavía.

Aprenderéis a diseñar el esquema, verificar una conexión, versionar cambios con migraciones, utilizar modelos y colecciones, comprobar restricciones y documentar resultados.

## 2. Punto de partida

<!-- Adaptación a tareas: recursos y separación entre frontend y backend. -->
Revisad la [presentación de Laravel, Eloquent y MySQL](../presentaciones/07-presentacion-laravel-eloquent-mysql.md), la [guía del entorno](../presentaciones/02-instalacion-entorno.md) y vuestra [Actividad 4](./04%20-%20actividad4-interaccion-carrito-formularios.md). Partid del mismo repositorio y backend Laravel.

Trabajad solo con datos de prueba. Antes de ejecutar operaciones, comprobad qué conexión y base utiliza Laravel; no uséis una base compartida ni datos que deban conservarse.

## 3. Tareas obligatorias

### Tarea 1. Diseñar el esquema

<!-- Adaptación a tareas: esquema inicial sin relaciones. -->
Documentad una tabla `tasks` con clave primaria `id`, `text` obligatorio de hasta 255 caracteres, `completed` booleano obligatorio con valor inicial falso, y `created_at` y `updated_at`. Explicad tipos, clave y restricciones. Esta fase no necesita categorías ni relaciones; asociar tareas a usuarios se abordará más adelante.

Explicad por qué `NOT NULL` no impide por sí solo un texto vacío o compuesto de espacios, y por qué las reglas de contenido del formulario deberán volver a validarse en el servidor cuando exista la API.

### Tarea 2. Conexión y migración

<!-- Adaptación a tareas: creación de Task y comprobación de la base local. -->
1. Comprobad que Laravel se conecta a vuestra base local MySQL con un usuario de aplicación distinto de `root`.
2. Guardad la contraseña solo en `backend/.env`; no subáis `.env` ni secretos. Incluid `backend/.env.example` sin credenciales y documentad las variables necesarias.
3. Comprobad que no existe ya una tabla o modelo con ese nombre. Desde `backend/`, podéis generar el modelo y migración con `php artisan make:model Task -m`.
4. Definid el esquema, revisad que `down()` revierta la creación y ejecutad:

```powershell
php artisan migrate
php artisan migrate:status
```

5. Verificad en MySQL la tabla, columnas, clave primaria, nulabilidad y valor predeterminado.
6. Comprobad que la conexión de Laravel usa modo SQL estricto (`STRICT_TRANS_TABLES` o `STRICT_ALL_TABLES`) para las pruebas de integridad; si no está activo, consultad al tutor. No modifiquéis la configuración global de un servidor compartido.

Para cambios posteriores en migraciones ya compartidas, cread otra migración cuando corresponda. No utilicéis `migrate:fresh`, `migrate:refresh` ni `migrate:rollback` como atajo: pueden eliminar datos o tablas.

### Tarea 3. Modelo y datos

<!-- Adaptación a tareas: modelo, colección y consultas filtradas. -->
Configurad `Task` para la tabla correspondiente y el cast booleano de `completed`. Explicad la diferencia entre modelo y migración.

Utilizad Eloquent, por ejemplo con Tinker si está disponible. Si no está disponible, consultad al tutor antes de instalar dependencias. Cread al menos **seis tareas de prueba**, con tareas pendientes y completadas; podéis usar los textos del frontend. Obtened los identificadores realmente generados, sin suponer que comienzan en 1.

Recuperad todas las tareas como colección y consultad las pendientes mediante un filtro. Comprobad en MySQL que coinciden con los datos almacenados. Los seeders son opcionales; antes de ejecutarlos, revisad su efecto y la base seleccionada.

### Tarea 4. Operaciones e integridad

<!-- Adaptación a tareas: CRUD y restricciones de la tabla tasks. -->
Cread una tarea adicional de prueba para actualizar y eliminar, manteniendo al menos seis al final:

1. Marcadla como completada con Eloquent y recuperadla de nuevo para comprobar el cambio.
2. Intentad insertar una tarea con `text = null`; con la conexión en modo estricto, MySQL debe rechazarla. Registrad el error esperado.
3. Insertad otra tarea sin indicar `completed`, recuperadla de la base y comprobad que su valor es falso.
4. Eliminad la tarea adicional y verificad que ya no se recupera. No borréis datos reales.

### Tarea 5. Pruebas y documentación

<!-- Adaptación a tareas: evidencias y pruebas de persistencia. -->
En `docs/actividad5-persistencia.md`, registrad el diseño, funciones de MySQL, Laravel y Eloquent, diferencias entre migración y modelo, variables sin secretos, base seleccionada, comandos, estado de migraciones, rutas de archivos y resultados. Incluid datos usados, resultado esperado y observado, capturas o salidas e incidencias o su ausencia.

| Prueba | Resultado esperado |
|---|---|
| Aplicar y consultar migraciones | Migración aplicada y tabla con esquema previsto |
| Crear y consultar seis tareas | Eloquent recupera los registros guardados |
| Filtrar tareas pendientes | La colección contiene solo tareas no completadas |
| Completar la tarea adicional | Al recuperarla, `completed` es verdadero |
| Insertar `text = null` en modo estricto | MySQL rechaza la operación |
| Insertar sin `completed` y recuperar | La tarea aparece pendiente por defecto |
| Eliminar la tarea adicional | Ya no se recupera y permanecen al menos seis tareas |

No ocultéis los errores esperados ni los presentéis como fallos inesperados.

## 4. Entrega

<!-- Adaptación a tareas: entrega de la migración y el modelo. -->
Partid del estado final de la Actividad 4; si no está integrado en `develop`, cread `features/Actividad5` desde su commit final. Realizad allí los commits y abrid pull requests a `develop` y `master`, dejándolas abiertas para revisión según la Actividad 1; indicad si contienen commits anteriores.

Entregad enlace al repositorio, migración, modelo, README actualizado si es necesario y `docs/actividad5-persistencia.md`. Una base local no se sube con las migraciones; solo incluid datos de prueba si están preparados como código sin secretos. No subáis `.env`, contraseñas ni volcados con información privada.

Antes de entregar, comprobad conexión local, esquema y migración, cast booleano, al menos seis tareas, CRUD, filtrado, restricciones, documentación y conservación del frontend sin conexión a la API.

## 5. Criterios de evaluación

<!-- Adaptación a tareas: criterios y límites de la evidencia de persistencia. -->
La actividad aporta evidencias parciales de [RAS.md](../RAS.md): **DWS RA6 a, b, c y e** (tecnologías, conexión, recuperación y colecciones), **DWS RA6 f y g** (operaciones y pruebas en desarrollo), **DWS RA5 e y h** (configuración y documentación), y del objetivo de integridad del **DWS RA6**. No demuestra todavía la publicación web de **DWS RA6 d**, ni por sí sola el cumplimiento de los criterios que requieren una aplicación web.

## 6. Rúbrica

<!-- Adaptación a tareas: descriptores y pesos de las pruebas Eloquent. -->
Valorad cada fila de **0 a 4** y calculad `nivel / 4 × peso`; la suma máxima es **100 puntos**. Los pesos son una propuesta y su aplicación a los módulos corresponde a la programación docente.

| CCEE y peso | 4 — Completo | 3 — Adecuado | 2 — Parcial | 1 — Inicial | 0 — Sin evidencia |
|---|---|---|---|---|---|
| DWS6 a · 10 | Explica MySQL, Laravel, Eloquent, migraciones y modelos | Explicación correcta con una omisión menor | Distingue algunas herramientas | Las menciona con errores importantes | No explica tecnologías |
| DWS5 e · 10 | Conexión local y variables necesarias documentadas sin secretos | Configuración correcta con documentación mejorable | Configuración incompleta | Intento sin comprobación clara | No configura ni documenta |
| DWS6 b · 15 | Laravel conecta y aplica la migración; esquema y estado verificados | Conexión y migración correctas con una evidencia menor incompleta | Conecta, pero el esquema o comprobación están incompletos | Intento con fallos persistentes | No demuestra conexión |
| DWS6 c, e · 20 | Recupera colecciones completas y filtradas con datos coherentes | Consultas correctas con una omisión menor | Recupera datos pero falta el filtro o su comprobación | Consultas mínimas | No recupera datos |
| DWS6 f, evidencia parcial · 15 | Crea, actualiza y elimina con Eloquent y verifica resultados | Operaciones correctas con una comprobación menor incompleta | Solo funcionan algunas operaciones | Intentos sin resultado verificable | No demuestra operaciones |
| DWS6, integridad · 15 | Diseño y restricciones coherentes; prueba `NOT NULL` y valor inicial | Restricciones correctas con una evidencia menor incompleta | Solo se demuestra una prueba | Restricciones o pruebas insuficientes | No demuestra integridad |
| DWS5 h y DWS6 g, evidencia parcial · 15 | Documenta pruebas, resultados, comandos e incidencias o su ausencia | Documentación suficiente con una omisión menor | Faltan varias pruebas o resultados | Evidencias mínimas | No prueba ni documenta |
