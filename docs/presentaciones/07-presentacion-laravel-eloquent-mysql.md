# Presentación: Laravel, Eloquent y MySQL

## Instrucciones generales para Gamma

<!-- Adaptación a tareas: modelo Task y tabla tasks como ejemplo común. -->
Genera una presentación en español para alumnado de segundo de DAW, curso 2026/2027. Usa un tono claro y cercano y, cuando te dirijas al alumnado, utiliza la segunda persona del plural («vosotros»).

Prepara **una diapositiva por cada bloque numerado**, con poco texto, diagramas sencillos y fragmentos de código legibles. Duración orientativa: 45–55 minutos más preguntas; si es necesario, dividid la explicación en dos sesiones.

Da por conocidos los fundamentos de PHP, SQL y claves primarias. Parte del entorno Laravel y MySQL preparado en la Actividad 1 y del gestor de tareas individual de las actividades 2 a 4.

Usa un ejemplo coherente en inglés para ajustarte a las convenciones de Eloquent y React: modelo `Task`, tabla `tasks`, y campos `id`, `text` y `completed`. Explica el significado de los nombres al alumnado; sus propios proyectos pueden utilizar otros nombres si configuran correctamente las convenciones.

Esta presentación prepara la **Actividad 5**: diseño, migraciones, modelos y operaciones sobre datos de prueba. La API REST y la conexión con React se abordarán después. Los fragmentos son ejemplos didácticos, no una aplicación completa. No inventes plazos ni criterios de calificación.

## 1. De las tareas en memoria a la base de datos

<!-- Adaptación a tareas: transición desde React en memoria hasta MySQL. -->
Presenta el título **«Laravel, Eloquent y MySQL»** y el subtítulo «Proyecto Intermodular · 2.º DAW · 2026/2027».

Contrasta las tareas actuales, con datos locales en React, con el objetivo: definir y probar datos persistentes en MySQL mediante Laravel.

Representa dos líneas de trabajo:

- **Mini-proyecto individual:** tareas con texto y estado de finalización.
- **Proyecto de equipo:** diseñar las entidades y relaciones adecuadas a su propia idea.

Aclara que hoy no conectaremos React con la base de datos ni construiremos todavía la API.

## 2. ¿Qué hace cada pieza?

Representa el flujo **código PHP → modelo Eloquent → conexión Laravel → MySQL**.

Explica con una frase:

- **MySQL:** almacena tablas y registros.
- **Laravel:** proporciona configuración y herramientas para trabajar con la base de datos.
- **Eloquent:** es el ORM de Laravel; permite consultar y manipular registros mediante modelos PHP.
- **Migraciones:** describen cambios en la estructura de la base de datos.

Aclara que Eloquent no elimina la necesidad de comprender SQL, las relaciones ni las restricciones.

## 3. Diseñar antes de programar

<!-- Adaptación a tareas: esquema inicial de una sola tabla sin relaciones. -->
Presenta una única tabla inicial:

```text
tasks
-----
id (PK)
text
completed
created_at
updated_at
```

Explica que cada fila representa una tarea y que las marcas de tiempo las gestiona Eloquent por convención. Esta primera versión no necesita relaciones. Cada equipo deberá justificar las entidades, relaciones y reglas de su propio proyecto; la asociación de tareas a usuarios llegará al trabajar autenticación.

## 4. Tipos y restricciones

<!-- Adaptación a tareas: campos, valores por defecto y límites de NOT NULL. -->
Muestra una tabla breve con decisiones del ejemplo:

| Dato | Decisión |
|---|---|
| Identificador | Clave primaria generada |
| Texto | Cadena obligatoria, hasta 255 caracteres |
| Completada | Booleano con valor inicial `false` |
| Marcas de tiempo | Fecha de creación y actualización |

Explica la diferencia entre `null`, un valor predeterminado y una restricción de integridad. El campo `text` no admite `null`, pero esa restricción por sí sola no impide cadenas vacías o solo espacios; la regla de contenido se validará también en el servidor cuando se construya la API.

## 5. Conexión con MySQL

Recuerda que la aplicación lee la configuración de base de datos de su entorno. Muestra solo nombres de variables, sin credenciales:

```dotenv
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=nombre_de_la_base_local
DB_USERNAME=usuario_local
DB_PASSWORD=
```

Indicad que el puerto, el usuario y el nombre pueden variar. Configurad la contraseña real **solo en vuestro `.env` local**, no en una diapositiva o repositorio; una contraseña vacía en este esquema no es una recomendación.

Recordad: no subir `.env` ni credenciales, no utilizar `root` en la aplicación y consultar la guía de instalación para crear la base y el usuario locales.

## 6. Migraciones: el esquema versionado

Define una migración como un archivo PHP que describe un cambio en el esquema de la base de datos.

Explica:

- `up()` aplica el cambio.
- `down()` define cómo revertirlo.
- Las migraciones viven en `backend/database/migrations/` y se comparten mediante Git.
- Compartir una migración no comparte los registros ni las credenciales locales.

Representa **migraciones → `php artisan migrate` → tablas**. Aclara que `migrate` ejecuta las migraciones pendientes, no vuelve a crear automáticamente todas las tablas.

## 7. Generar modelos y migraciones

<!-- Adaptación a tareas: generación del modelo Task y su migración. -->
Desde `backend/`, muestra:

```powershell
php artisan make:model Task -m
```

Explica que `-m` genera también la migración correspondiente y que los modelos se crean en `app/Models/`. Hay que **editar la migración antes de ejecutarla**. Comprobad que no existe ya una tabla o modelo con ese nombre.

## 8. Migración de tareas

<!-- Adaptación a tareas: esquema de tasks con texto y estado. -->
Muestra solo el contenido ilustrativo de `up()` dentro de la migración de tareas:

```php
Schema::create('tasks', function (Blueprint $table) {
    $table->id();
    $table->string('text');
    $table->boolean('completed')->default(false);
    $table->timestamps();
});
```

Explica que `id()` crea el identificador, `string('text')` define una cadena obligatoria de hasta 255 caracteres por defecto, `default(false)` inicia las tareas sin completar y `timestamps()` añade `created_at` y `updated_at`.

Indicad que el archivo generado incluye los imports y la estructura de migración; este fragmento no los sustituye. El método `down()` debe eliminar la tabla que crea esta migración.

## 9. Revertir la migración

<!-- Adaptación a tareas: reversión del esquema de tasks y advertencia de pérdida de datos. -->
Muestra el contenido ilustrativo de `down()` de la misma migración:

```php
Schema::dropIfExists('tasks');
```

Explica que `down()` describe cómo revertir el cambio y que eliminar esta tabla también elimina sus datos. Mostradlo como parte del archivo generado, no como una instrucción para ejecutar ahora.

## 10. Aplicar y verificar el esquema

<!-- Adaptación a tareas: comprobación del esquema y modo SQL estricto. -->
Desde `backend/`, muestra:

```powershell
php artisan migrate
php artisan migrate:status
```

Explica que deben comprobarse el resultado del comando y la tabla, columnas, valores iniciales y clave primaria en la herramienta MySQL que utilicen.

Para las pruebas de integridad, verificad también que la conexión utilizada por Laravel emplea modo SQL estricto (`STRICT_TRANS_TABLES` o `STRICT_ALL_TABLES`); si no está activo, consultad al tutor. No cambiéis la configuración global del servidor compartido.

Ante un error, revisad primero el mensaje, la conexión, los permisos y el estado de las migraciones. No recomendéis borrar o recrear toda la base como solución automática.

## 11. Cambios y precauciones

Explica que, si una migración ya se ha compartido o aplicado en otros entornos, normalmente se crea **una nueva migración** para el cambio de esquema, en lugar de modificar la ya ejecutada.

Presenta `php artisan migrate:rollback` solo como concepto: revierte el último lote de migraciones y puede eliminar tablas o datos, según sus métodos `down()`.

Advertid de que `migrate:fresh`, `migrate:refresh` y otros procedimientos destructivos pueden borrar datos. No los ejecutéis sobre una base compartida o con datos que deban conservarse; antes verificad la conexión y disponed de una copia apropiada.

## 12. Modelos Eloquent y convenciones

<!-- Adaptación a tareas: convención entre Task y tasks. -->
Explica que `Task` representa la tabla `tasks`; cada instancia representa un registro.

Muestra las convenciones utilizadas: clase en singular, tabla en plural, clave primaria `id` y columnas de marcas de tiempo. Indicad que pueden configurarse si el esquema utiliza otros nombres.

No afirmes que definir un modelo crea la tabla: para eso se ejecutan las migraciones.

## 13. Tipos en el modelo

<!-- Adaptación a tareas: conversión booleana de completed. -->
Muestra el método dentro de `Task`:

```php
protected function casts(): array
{
    return [
        'completed' => 'boolean',
    ];
}
```

Explica que el cast permite trabajar con `completed` como booleano en el modelo y al serializarlo. No modifica la estructura de la tabla ni sustituye la validación del servidor.

## 14. Integridad y validación

<!-- Adaptación a tareas: restricciones de base de datos y validación del texto. -->
Contrasta la clave primaria, el campo obligatorio y el valor predeterminado de MySQL con las reglas de la aplicación: una tarea debe contener alguna letra o número y no puede superar el tamaño del campo.

Aclara que `NOT NULL` no rechaza necesariamente texto vacío ni comprueba si contiene letras o números. La validación en React mejora la experiencia, pero la API deberá verificar de nuevo los datos en el servidor.

## 15. Crear datos de prueba

<!-- Adaptación a tareas: creación de un modelo Task mediante Tinker. -->
Explica que podéis experimentar con **Tinker** en una base local de desarrollo, si está disponible en vuestro proyecto:

```powershell
php artisan tinker
```

Dentro de Tinker, muestra este ejemplo secuencial. Es asignación explícita de atributos, no asignación masiva:

```php
$tarea = new \App\Models\Task();
$tarea->text = 'Preparar el entorno';
$tarea->completed = false;
$tarea->save();
```

Explica que `save()` persiste el modelo y que `$tarea->id` contiene el identificador realmente generado, no un `id` supuesto. Revisad los datos existentes antes de repetir el ejemplo. Si el comando `tinker` no aparece en vuestro proyecto, consultad al tutor antes de instalar nada.

## 16. Consultar datos

<!-- Adaptación a tareas: consulta de todas las tareas y de las pendientes. -->
Dentro de la misma sesión de ejemplo, muestra:

```php
\App\Models\Task::all();
\App\Models\Task::where('completed', false)->get();
$tarea->id;
```

Explica que `all()` y `get()` devuelven colecciones y que la segunda consulta filtra las tareas pendientes.

Aclarad que estas variables existen porque se crearon en la diapositiva anterior; en otra sesión hay que recuperar los registros. No presentéis la consulta como una petición HTTP ni como datos visibles todavía en React.

## 17. Actualizar y eliminar

<!-- Adaptación a tareas: actualización y eliminación de una tarea de prueba. -->
Continuando con la tarea de prueba de la sesión:

```php
$tarea->completed = true;
$tarea->save();

$tarea->delete();
```

Explica que la actualización y la eliminación afectan a la base de datos. Verificad el resultado antes y después mediante una consulta o la herramienta MySQL.

Advertid de que `delete()` elimina el registro de este ejemplo; no es una papelera automática. Utilizad únicamente datos de prueba y revisad las restricciones antes de borrar.

## 18. Integridad, seguridad y pruebas

<!-- Adaptación a tareas: pruebas CRUD, NOT NULL y valor inicial. -->
Presenta una comprobación por caso. Si se ha seguido la diapositiva anterior, cread otra tarea de prueba:

- Crear una tarea y recuperar su identificador.
- Consultar tareas pendientes y comprobar la nueva tarea.
- Marcarla como completada y verificar el cambio en MySQL.
- Intentar insertar una tarea con `text` igual a `null`: MySQL debe rechazarla.
- Insertar otra tarea sin indicar `completed`, recuperarla de la base y comprobar que el valor inicial es falso.
- Eliminar una tarea de prueba y comprobar que ya no aparece.

Indicad que deben registrarse los resultados esperados y observados, incluidos los errores esperados de integridad. No probéis eliminaciones con datos reales. Las restricciones ayudan a proteger los datos, pero **no sustituyen la validación ni la autorización** de futuras peticiones.

## 19. Datos de prueba repetibles

Introduce los **seeders** como una forma de poblar una base de desarrollo con datos de prueba de manera reproducible.

Explica que no son migraciones: una migración define cambios de estructura y un seeder inserta datos. Antes de ejecutar un seeder, comprobad qué hace y sobre qué base actúa; repetirlo puede duplicar datos o provocar conflictos de unicidad si no se ha diseñado para evitarlo.

No exijas un seeder concreto ni afirmes que se ejecuta automáticamente al migrar.

## 20. Actividad 5 y aplicación al proyecto del equipo

<!-- Adaptación a tareas: alcance de persistencia y aplicación al proyecto propio. -->
Presenta la siguiente tarea individual:

- Diseñar la tabla de tareas y sus restricciones.
- Crear la migración y el modelo Eloquent de tarea.
- Introducir datos de prueba y comprobar operaciones CRUD e integridad.
- Documentar el diseño, las pruebas y los resultados.

Después, cada equipo podrá trasladar el aprendizaje al diseño de su propia base de datos: elegir entidades, relaciones y restricciones según su idea, sin copiar obligatoriamente el gestor de tareas.

Aclara que el enunciado y los criterios concretos se facilitarán en la actividad. La API se desarrollará en la Actividad 6 y la conexión con React llegará más adelante.

## 21. Comprobación de comprensión

<!-- Adaptación a tareas: preguntas sobre el esquema y sus restricciones. -->
Cierra con estas preguntas:

1. ¿Qué diferencia hay entre una migración y un modelo?
2. ¿Qué significan la clave primaria y el valor predeterminado de `completed`?
3. ¿Por qué impedir `null` no basta para validar el texto de una tarea?
4. ¿Qué hace `save()` y qué diferencia hay entre estructura y datos de prueba?
5. ¿Por qué no debe subirse `.env` al repositorio?

Proponed: **«Diseñad en papel las entidades de vuestro proyecto de equipo y justificad una relación y una restricción»**.

---

## Notas para el tutor — no incluir en la presentación

<!-- Adaptación a tareas: precisión sobre los fragmentos de migración. -->
- La secuencia de ejemplos presupone Laravel configurado y una base MySQL **local de desarrollo**. Los comandos de Tinker manipulan datos y deben ejecutarse solo si el proyecto dispone del comando.
- Las diapositivas de migración muestran fragmentos de `up()` y `down()`, no archivos completos. Comprobad que el alumnado revisa ambos métodos y los imports antes de ejecutar.
- El ejemplo usa nombres ingleses para aprovechar las convenciones. Si se usan nombres españoles u otras claves, será necesario especificar las tablas y claves correspondientes.
- La presentación contribuye especialmente a **DWS RA6** mediante configuración, consultas y modificación de datos. La publicación en una aplicación web y la evaluación completa de los CCEE requieren evidencias posteriores; no las atribuyáis a estas diapositivas.

### Material de apoyo

- [Guía de preparación del entorno](./02-instalacion-entorno.md).
- [Planificación de presentaciones y actividades](../planificacion-presentaciones-actividades.md).
- [Resultados de aprendizaje y criterios](../RAS.md).
- [Laravel 13: configuración de bases de datos](https://laravel.com/docs/13.x/database).
- [Laravel 13: migraciones](https://laravel.com/docs/13.x/migrations).
- [Laravel 13: introducción a Eloquent](https://laravel.com/docs/13.x/eloquent).
- [Laravel 13: relaciones Eloquent](https://laravel.com/docs/13.x/eloquent-relationships).
- [Laravel 13: seeders](https://laravel.com/docs/13.x/seeding).

Este documento contiene los prompts para generar la presentación en Gamma, no la presentación ya generada.
