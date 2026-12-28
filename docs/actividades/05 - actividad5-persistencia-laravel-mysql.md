# Actividad 5: persistencia con Laravel, Eloquent y MySQL

## 1. Presentación

Continuaréis el mini-proyecto individual para preparar la base de datos del catálogo. Diseñaréis productos y categorías, crearéis sus tablas mediante migraciones y utilizaréis modelos Eloquent para comprobar consultas y operaciones sobre datos de prueba.

Trabajaréis en el backend Laravel y en una **base MySQL local de desarrollo**. Conservad el frontend de la Actividad 4: seguirá utilizando sus datos locales. No desarrollaréis todavía la API REST ni conectaréis React con MySQL; esas tareas se abordarán en actividades posteriores.

## 2. Objetivos

Al finalizar, deberéis ser capaces de:

- Diseñar tablas, claves y relaciones a partir de las necesidades del catálogo.
- Configurar y comprobar la conexión de Laravel con MySQL.
- Crear y ejecutar migraciones sin perder el trabajo anterior.
- Definir modelos Eloquent y sus relaciones.
- Crear, recuperar, actualizar y eliminar registros de prueba.
- Verificar las restricciones de integridad y documentar los resultados.

## 3. Punto de partida

Revisad la [presentación de Laravel, Eloquent y MySQL](../presentaciones/07-presentacion-laravel-eloquent-mysql.md), la [guía de preparación del entorno](../presentaciones/02-instalacion-entorno.md) y vuestra entrega de la [Actividad 4](./04%20-%20actividad4-interaccion-carrito-formularios.md).

Partid del mismo repositorio y de la aplicación Laravel creada en la Actividad 1. Necesitaréis MySQL iniciado y una base local de desarrollo con un usuario propio para la aplicación.

**Trabajad solo con datos de prueba.** Antes de modificar registros, comprobad la base y la conexión que está utilizando Laravel. No utilicéis una base compartida ni una que contenga datos que deban conservarse.

## 4. Tareas obligatorias

### Tarea 1. Diseñar las tablas

Elaborad un diagrama o una tabla de diseño con:

- Una tabla de **categorías** con identificador y nombre.
- Una tabla de **productos** con identificador, nombre, descripción, precio, disponibilidad, imagen y categoría.
- Una relación uno a muchos: una categoría puede tener varios productos y cada producto debe pertenecer a una categoría.
- Claves primarias, clave foránea, tipos de datos, campos obligatorios u opcionales y restricciones.

Usad un tipo decimal con dos posiciones decimales para el precio y guardad la ruta o URL de la imagen como texto, sin almacenar el archivo en la base de datos. La imagen amplía el ejemplo de la presentación para conservar los datos del catálogo anterior. Justificad qué ocurrirá si se intenta eliminar una categoría que aún contiene productos: en esta actividad **la base debe impedir su eliminación**.

Podéis seguir los nombres `categories`, `products` y `category_id` de la presentación o elegir otros. Si cambiáis las convenciones, configurad explícitamente los modelos, las tablas y las claves necesarios.

### Tarea 2. Configurar y comprobar la conexión

1. Comprobad que Laravel se conecta a vuestra base local MySQL con el usuario de aplicación, no con `root`.
2. Mantened la contraseña en `backend/.env` y no subáis ese archivo ni otras credenciales a Git.
3. Incluid `backend/.env.example` sin secretos y documentad qué variables de conexión debe configurar cada persona.
4. Registrad el nombre de la base de desarrollo y cómo habéis comprobado que es la utilizada por Laravel; no registréis contraseñas.

### Tarea 3. Crear las migraciones

1. Cread las migraciones de categorías y productos y sus modelos. Si seguís los nombres de la presentación, podéis generarlos con `php artisan make:model Category -m` y `php artisan make:model Product -m` desde `backend/`.
2. Definid las columnas, claves y restricciones del diseño. El nombre de categoría debe ser único, la descripción del producto puede ser opcional y la disponibilidad debe tener un valor inicial.
3. Comprobad que la migración de categorías se ejecutará antes que la de productos y que los métodos `down()` revierten cada cambio respetando las dependencias.
4. Ejecutad desde `backend/`:

```powershell
php artisan migrate
php artisan migrate:status
```

5. Verificad en vuestra herramienta MySQL que existen las tablas, las columnas y la clave foránea previstas.

No modifiquéis migraciones antiguas ya compartidas para resolver un cambio nuevo: cread otra migración cuando corresponda. No utilicéis `migrate:fresh`, `migrate:refresh` ni `migrate:rollback` como atajo para completar la actividad; pueden borrar datos o tablas.

### Tarea 4. Definir los modelos y relaciones

1. Definid la relación **una categoría tiene muchos productos** y la relación inversa **un producto pertenece a una categoría**.
2. Comprobad que los modelos apuntan a las tablas y claves que habéis diseñado.
3. Explicad en la documentación la diferencia entre la relación Eloquent y la clave foránea de MySQL.

### Tarea 5. Insertar y consultar datos de prueba

Utilizad Eloquent, por ejemplo mediante Tinker si el comando está disponible en vuestro proyecto. Si no está disponible, consultad al tutor antes de instalar herramientas o dependencias.

1. Cread al menos **dos categorías y seis productos**, repartidos entre ellas, a partir de los datos del catálogo de React, incluida la ruta o URL de cada imagen. Si solo teníais una categoría, añadid otra para practicar la relación y documentad cualquier diferencia respecto al catálogo local. Conservad al menos un producto no disponible. Utilizad identificadores realmente obtenidos de los registros creados; no supongáis que empiezan en 1.
2. Recuperad una colección de productos y realizad una consulta filtrada, por ejemplo por disponibilidad.
3. Consultad los productos de una categoría y la categoría de un producto mediante las relaciones de los modelos.
4. Comprobad en MySQL que los datos consultados son los almacenados.

Podéis usar seeders para preparar datos reproducibles, pero no son obligatorios. Antes de ejecutar cualquier seeder, revisad sus efectos y la base seleccionada; evitad duplicados o conflictos al repetirlo.

### Tarea 6. Comprobar cambios e integridad

Cread un **producto adicional de prueba** para las operaciones que modifican o eliminan datos, de forma que al final sigan existiendo al menos seis productos:

1. Modificad su precio con Eloquent y comprobad el valor guardado.
2. Intentad guardar otro producto con un identificador de categoría que hayáis comprobado que **no existe**. MySQL debe rechazarlo; registrad el error esperado.
3. Intentad eliminar una categoría que todavía tenga productos. La restricción elegida debe impedirlo y los productos deben conservarse.
4. Eliminad el producto adicional de prueba con Eloquent y comprobad que ya no se recupera.

Registrad cada operación y verificad el estado final de las tablas. No ocultéis los errores esperados ni los presentéis como fallos inesperados.

### Tarea 7. Documentar y probar

En `docs/actividad5-persistencia.md`, dentro de vuestro repositorio, incluid:

1. El diseño de tablas y relaciones, con tipos y restricciones justificadas.
2. Una explicación breve del papel de MySQL, Laravel y Eloquent, y de la diferencia entre migraciones y modelos.
3. Los comandos utilizados, la base de desarrollo seleccionada y el resultado de `migrate` y `migrate:status`, sin credenciales.
4. Los fragmentos o rutas de los modelos y migraciones relevantes y una explicación de sus relaciones.
5. Una tabla de pruebas con datos utilizados, resultado esperado y resultado observado. Añadid capturas o salidas pertinentes y registrad incidencias y soluciones; si no hubo incidencias, indicadlo.

Comprobad, como mínimo:

| Prueba | Resultado esperado |
|---|---|
| Ejecutar las migraciones pendientes y revisar su estado | Las migraciones del catálogo aparecen aplicadas y las tablas existen en MySQL |
| Crear dos categorías y seis productos | Se guardan con claves válidas y se recuperan desde Eloquent |
| Consultar las relaciones en ambos sentidos | Se obtienen la categoría de un producto y los productos de una categoría |
| Cambiar el precio del producto adicional | El nuevo valor se conserva al volver a consultarlo |
| Insertar un producto con categoría inexistente | MySQL rechaza la operación por la clave foránea |
| Eliminar una categoría con productos | MySQL rechaza la operación y conserva los productos |
| Eliminar el producto adicional | Ya no se recupera y permanecen al menos seis productos |

## 5. Entrega

Seguid el flujo de las actividades anteriores:

- Partid del estado final de la Actividad 4. Si sus cambios aún no están incorporados a `develop`, cread `features/Actividad5` desde el commit que los contiene.
- Realizad los commits en `features/Actividad5` y abrid las pull requests hacia `develop` y `master` según las instrucciones de la Actividad 1; dejadlas abiertas para revisión. Si contienen commits anteriores aún no integrados, indicadlo.
- Entregad el enlace al repositorio, las migraciones, los modelos, el `README.md` actualizado cuando sea necesario y `docs/actividad5-persistencia.md` con las evidencias.
- Incluid los datos de prueba en el repositorio solo si los habéis preparado como código, por ejemplo en un seeder sin secretos. Una base local no se sube automáticamente con las migraciones.
- No subáis `.env`, contraseñas, volcados con información privada ni datos personales reales.

Antes de entregar, comprobad:

- [ ] El diseño y las migraciones describen categorías, productos y su relación.
- [ ] Laravel utiliza vuestra base local y las migraciones aparecen aplicadas.
- [ ] Los modelos consultan la relación en ambos sentidos.
- [ ] Permanecen al menos dos categorías y seis productos de prueba.
- [ ] Habéis comprobado creación, consulta, actualización y eliminación con Eloquent.
- [ ] La base rechaza la categoría inexistente y el borrado de una categoría con productos.
- [ ] El frontend anterior se conserva y no se ha conectado todavía a la API.
- [ ] La documentación contiene resultados observados y no incluye secretos.

## 6. Criterios de evaluación

La actividad aporta evidencias parciales de los criterios de [RAS.md](../RAS.md):

- **DWS RA6 a, b, c y e:** tecnologías de acceso, conexión, recuperación y uso de colecciones de datos.
- **DWS RA6 f y g:** modificación, eliminación, pruebas y documentación desde Laravel. En esta actividad se realizan desde el entorno de desarrollo; la funcionalidad web se completará posteriormente.
- **DWS RA5 e:** configuración de la aplicación.
- **DWS RA5 h:** pruebas y documentación del código.
- **DWS RA6, en conjunto:** integridad de la información mediante claves y restricciones.

La actividad no demuestra todavía la publicación web de datos del **DWS RA6 d**, ni por sí sola el cumplimiento completo de los criterios que requieren una aplicación web.

## 7. Rúbrica

Cada fila se valora de **0 a 4**. Calculad sus puntos como `nivel / 4 × peso` y sumad las filas: el máximo es **100 puntos**. Los pesos son una propuesta para esta actividad; su aplicación a la calificación de los módulos corresponde a la programación docente.

| CCEE y peso | 4 — Completo | 3 — Adecuado | 2 — Parcial | 1 — Inicial | 0 — Sin evidencia |
|---|---|---|---|---|---|
| DWS6 a · 10 | Explica correctamente las funciones de MySQL, Laravel, Eloquent, migraciones y modelos | Explicación correcta con una omisión menor | Distingue solo algunas herramientas | Las menciona con errores importantes | No explica las tecnologías |
| DWS5 e · 10 | Conexión local y variables necesarias documentadas sin secretos | Configuración correcta con documentación mejorable | Configuración incompleta o poco reproducible | Intento de configuración sin comprobación clara | No configura ni documenta |
| DWS6 b · 15 | Laravel conecta y aplica las migraciones; esquema y estado están verificados | Conexión y migraciones correctas con una evidencia menor incompleta | Conecta, pero el esquema o su comprobación están incompletos | Hay un intento con fallos persistentes | No demuestra conexión |
| DWS6 c, e · 20 | Recupera colecciones, filtra y consulta ambas relaciones con datos coherentes | Consultas correctas con una omisión menor | Recupera datos, pero falta una relación o el filtro | Consultas mínimas o con fallos importantes | No recupera datos |
| DWS6 f, evidencia parcial · 15 | Crea, actualiza y elimina con Eloquent y verifica los resultados | Operaciones correctas con una comprobación menor incompleta | Solo funcionan algunas operaciones | Hay intentos sin resultado verificable | No demuestra operaciones |
| DWS6, integridad · 15 | Diseño y restricciones coherentes; ambas pruebas de integridad protegen los datos | Restricciones correctas con una evidencia menor incompleta | Solo se demuestra una de las pruebas | Restricciones o pruebas insuficientes | No demuestra integridad |
| DWS5 h y DWS6 g, evidencia parcial · 15 | Documenta todas las pruebas, resultados observados, comandos e incidencias o ausencia de ellas | Documentación suficiente con una omisión menor | Faltan varias pruebas o resultados | Evidencias mínimas sin resultados claros | No prueba ni documenta |

La rúbrica valora el trabajo de persistencia realizado en desarrollo; la API, la conexión con React y la demostración web se evaluarán en actividades posteriores.
