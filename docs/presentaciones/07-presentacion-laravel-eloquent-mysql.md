# Presentación: Laravel, Eloquent y MySQL

## Instrucciones generales para Gamma

Genera una presentación en español para alumnado de segundo de DAW, curso 2026/2027. Usa un tono claro y cercano y, cuando te dirijas al alumnado, utiliza la segunda persona del plural («vosotros»).

Prepara **una diapositiva por cada bloque numerado**, con poco texto, diagramas sencillos y fragmentos de código legibles. Duración orientativa: 45–55 minutos más preguntas; si es necesario, dividid la explicación en dos sesiones.

Da por conocidos los fundamentos de PHP, SQL, claves primarias y foráneas. Parte del entorno Laravel y MySQL preparado en la Actividad 1 y del catálogo individual de productos de las actividades 2 a 4.

Usa un ejemplo coherente en inglés para ajustarte a las convenciones de Eloquent: modelos `Category` y `Product`, tablas `categories` y `products`, y clave `category_id`. Explica el significado de los nombres al alumnado; sus propios proyectos pueden utilizar otros nombres si configuran correctamente las convenciones.

Esta presentación prepara la **Actividad 5**: diseño, migraciones, modelos y operaciones sobre datos de prueba. La API REST y la conexión con React se abordarán después. Los fragmentos son ejemplos didácticos, no una aplicación completa. No inventes plazos ni criterios de calificación.

## 1. Del catálogo en memoria a la base de datos

Presenta el título **«Laravel, Eloquent y MySQL»** y el subtítulo «Proyecto Intermodular · 2.º DAW · 2026/2027».

Contrasta el catálogo actual, con datos locales en React, con el objetivo: definir y probar datos persistentes en MySQL mediante Laravel.

Representa dos líneas de trabajo:

- **Mini-proyecto individual:** productos y categorías.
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

Presenta una relación **uno a muchos**:

```text
categories                         products
----------                         --------
id (PK)          1 ──────── N     id (PK)
name                               category_id (FK)
                                   name
                                   description
                                   price
                                   available
```

Explica que una categoría puede tener varios productos y que cada producto de este ejemplo pertenece a una categoría. `category_id` referencia `categories.id`.

Indicad que el diagrama es una propuesta para el mini-proyecto; cada equipo deberá justificar sus propias entidades, cardinalidades y reglas.

## 4. Tipos y restricciones

Muestra una tabla breve con decisiones del ejemplo:

| Dato | Decisión |
|---|---|
| Identificadores | Claves primarias generadas |
| Nombre | Texto obligatorio |
| Descripción del producto | Texto opcional |
| Precio | Decimal con dos posiciones decimales |
| Disponibilidad | Booleano con valor inicial |
| Categoría del producto | Clave foránea obligatoria |

Explica la diferencia entre `null`, un valor predeterminado y una restricción de integridad. Utiliza `DECIMAL`, no un tipo de coma flotante, como base del ejemplo de precios; aún habrá que definir las reglas monetarias de una aplicación real.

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

Desde `backend/`, muestra:

```powershell
php artisan make:model Category -m
php artisan make:model Product -m
```

Explica que `-m` genera también la migración correspondiente y que los modelos se crean en `app/Models/`. Hay que **editar las migraciones antes de ejecutarlas**.

Indicad que se debe crear primero `categories` y después `products`, porque la segunda tendrá una clave foránea hacia la primera. Comprobad el orden de los archivos generados antes de migrar.

## 8. Migración de categorías

Muestra solo el contenido ilustrativo de `up()` dentro de la migración de categorías:

```php
Schema::create('categories', function (Blueprint $table) {
    $table->id();
    $table->string('name')->unique();
    $table->timestamps();
});
```

Explica que `id()` crea el identificador, `unique()` impide nombres duplicados y `timestamps()` añade `created_at` y `updated_at`.

Indicad que el archivo generado incluye los imports y la estructura de migración; este fragmento no los sustituye. El método `down()` debe eliminar la tabla que crea esta migración.

## 9. Migración de productos

Muestra el contenido ilustrativo de `up()` de la migración de productos:

```php
Schema::create('products', function (Blueprint $table) {
    $table->id();
    $table->foreignId('category_id')->constrained()->restrictOnDelete();
    $table->string('name');
    $table->text('description')->nullable();
    $table->decimal('price', 8, 2);
    $table->boolean('available')->default(true);
    $table->timestamps();
});
```

Explica que `constrained()` enlaza `category_id` con `categories.id` siguiendo la convención. En este ejemplo, `restrictOnDelete()` impide eliminar una categoría mientras tenga productos relacionados. No la confundas con el borrado en cascada.

Indicad que el método `down()` elimina `products`, y que la reversión debe respetar las dependencias entre tablas.

## 10. Aplicar y verificar el esquema

Desde `backend/`, muestra:

```powershell
php artisan migrate
php artisan migrate:status
```

Explica que deben comprobarse el resultado del comando y las tablas, columnas y clave foránea en la herramienta MySQL que utilicen.

Ante un error, revisad primero el mensaje, la conexión, los permisos y el orden de las migraciones. No recomendéis borrar o recrear toda la base como solución automática.

## 11. Cambios y precauciones

Explica que, si una migración ya se ha compartido o aplicado en otros entornos, normalmente se crea **una nueva migración** para el cambio de esquema, en lugar de modificar la ya ejecutada.

Presenta `php artisan migrate:rollback` solo como concepto: revierte el último lote de migraciones y puede eliminar tablas o datos, según sus métodos `down()`.

Advertid de que `migrate:fresh`, `migrate:refresh` y otros procedimientos destructivos pueden borrar datos. No los ejecutéis sobre una base compartida o con datos que deban conservarse; antes verificad la conexión y disponed de una copia apropiada.

## 12. Modelos Eloquent y convenciones

Explica que `Category` representa la tabla `categories` y `Product` la tabla `products`; cada instancia representa un registro.

Muestra las convenciones utilizadas: clase en singular, tabla en plural, clave primaria `id` y columnas de marcas de tiempo. Indicad que pueden configurarse si el esquema utiliza otros nombres.

No afirmes que definir un modelo crea la tabla: para eso se ejecutan las migraciones.

## 13. Relación de categoría a productos

Muestra el método dentro de `Category`:

```php
use Illuminate\Database\Eloquent\Relations\HasMany;

public function products(): HasMany
{
    return $this->hasMany(Product::class);
}
```

Explica que `hasMany` permite consultar los productos relacionados con una categoría. `Product` está en el mismo espacio de nombres `App\Models` en este ejemplo.

## 14. Relación de producto a categoría

Muestra el método dentro de `Product`:

```php
use Illuminate\Database\Eloquent\Relations\BelongsTo;

public function category(): BelongsTo
{
    return $this->belongsTo(Category::class);
}
```

Explica que `belongsTo` representa la relación inversa y que Eloquent utiliza `category_id` por convención. La relación en el modelo complementa la clave foránea de la base de datos: no la crea por sí sola.

## 15. Crear datos de prueba

Explica que podéis experimentar con **Tinker** en una base local de desarrollo, si está disponible en vuestro proyecto:

```powershell
php artisan tinker
```

Dentro de Tinker, muestra este ejemplo secuencial. Es asignación explícita de atributos, no asignación masiva:

```php
$categoria = new \App\Models\Category();
$categoria->name = 'Periféricos';
$categoria->save();

$producto = new \App\Models\Product();
$producto->category_id = $categoria->id;
$producto->name = 'Teclado';
$producto->description = 'Teclado de ejemplo';
$producto->price = '49.95';
$producto->available = true;
$producto->save();
```

Explica que `save()` persiste cada modelo y que se utiliza el identificador realmente generado, no un `id` supuesto. El nombre de categoría es único: no repitáis el ejemplo sin revisar los datos existentes. Si el comando `tinker` no aparece en vuestro proyecto, consultad al tutor antes de instalar nada.

## 16. Consultar y relacionar datos

Dentro de la misma sesión de ejemplo, muestra:

```php
\App\Models\Product::where('available', true)->get();
$producto->category;
$categoria->products;
```

Explica que `get()` devuelve una colección de resultados y que las propiedades de relación permiten acceder a la categoría de un producto o a sus productos.

Aclarad que estas variables existen porque se crearon en la diapositiva anterior; en otra sesión hay que recuperar los registros. No presentéis la consulta como una petición HTTP ni como datos visibles todavía en React.

## 17. Actualizar y eliminar

Continuando con el producto de prueba de la sesión:

```php
$producto->price = '44.95';
$producto->save();

$producto->delete();
```

Explica que la actualización y la eliminación afectan a la base de datos. Verificad el resultado antes y después mediante una consulta o la herramienta MySQL.

Advertid de que `delete()` elimina el registro de este ejemplo; no es una papelera automática. Utilizad únicamente datos de prueba y revisad las restricciones antes de borrar.

## 18. Integridad, seguridad y pruebas

Presenta una comprobación por caso. Si se ha seguido la diapositiva anterior, cread otro producto de prueba antes de comprobar las restricciones:

- Crear una categoría y un producto relacionado.
- Recuperar el producto y comprobar su categoría.
- Modificar su precio y verificar el cambio en MySQL.
- Intentar usar un `category_id` inexistente: la base debe rechazarlo.
- Intentar eliminar una categoría con productos: la restricción del ejemplo debe impedirlo.
- Eliminar el producto de prueba y comprobar que ya no aparece.

Indicad que deben registrarse los resultados esperados y observados, incluidos los errores esperados de integridad. No probéis eliminaciones con datos reales. Las restricciones ayudan a proteger los datos, pero **no sustituyen la validación ni la autorización** de futuras peticiones.

## 19. Datos de prueba repetibles

Introduce los **seeders** como una forma de poblar una base de desarrollo con datos de prueba de manera reproducible.

Explica que no son migraciones: una migración define cambios de estructura y un seeder inserta datos. Antes de ejecutar un seeder, comprobad qué hace y sobre qué base actúa; repetirlo puede duplicar datos o provocar conflictos de unicidad si no se ha diseñado para evitarlo.

No exijas un seeder concreto ni afirmes que se ejecuta automáticamente al migrar.

## 20. Actividad 5 y aplicación al proyecto del equipo

Presenta la siguiente tarea individual:

- Diseñar productos, categorías y sus relaciones.
- Crear migraciones y modelos Eloquent.
- Introducir datos de prueba y comprobar operaciones CRUD e integridad.
- Documentar el diseño, las pruebas y los resultados.

Después, cada equipo podrá trasladar el aprendizaje al diseño de su propia base de datos: elegir entidades, relaciones y restricciones según su idea, sin copiar obligatoriamente el catálogo.

Aclara que el enunciado y los criterios concretos se facilitarán en la actividad. La API se desarrollará en la Actividad 6 y la conexión con React llegará más adelante.

## 21. Comprobación de comprensión

Cierra con estas preguntas:

1. ¿Qué diferencia hay entre una migración y un modelo?
2. ¿Por qué debe existir `categories` antes de crear la clave foránea de `products`?
3. ¿Qué ocurre si intentamos borrar una categoría que aún tiene productos en este ejemplo?
4. ¿Qué hace `save()` y qué diferencia hay entre estructura y datos de prueba?
5. ¿Por qué no debe subirse `.env` al repositorio?

Proponed: **«Diseñad en papel las entidades de vuestro proyecto de equipo y justificad una relación y una restricción»**.

---

## Notas para el tutor — no incluir en la presentación

- La secuencia de ejemplos presupone Laravel configurado y una base MySQL **local de desarrollo**. Los comandos de Tinker manipulan datos y deben ejecutarse solo si el proyecto dispone del comando.
- Las diapositivas de migración muestran el contenido de `up()`, no archivos completos. Comprobad que el alumnado revisa `down()`, imports y orden antes de ejecutar.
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
