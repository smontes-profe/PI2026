<!-- Adaptación a tareas: enunciado, pruebas y rúbrica de interacción en memoria. -->
# Actividad 4: interacción y gestión de tareas con React

## 1. Presentación y objetivos

Continuaréis la lista individual de la Actividad 3 para añadir tareas, marcarlas como completadas o pendientes y eliminarlas. Usaréis React, TypeScript y Tailwind, conservando el diseño adaptable y el modo oscuro.

Todo funcionará **en el navegador y en memoria**: al recargar se perderán los cambios y se restaurarán los datos iniciales. No conectaréis todavía Laravel ni MySQL, ni usaréis persistencia, `useEffect` o peticiones HTTP.

Aprenderéis a gestionar estado y eventos, actualizar arrays y objetos sin mutarlos, crear formularios controlados, validar mediante expresiones regulares y documentar pruebas.

## 2. Punto de partida

<!-- Adaptación a tareas: presentación y actividad anteriores. -->
Revisad la [presentación de estado, eventos y formularios](../presentaciones/06-presentacion-react-estado-eventos-formularios.md) y vuestra [Actividad 3](./03%20-%20actividad3-catalogo-tailwind.md). Trabajad en el mismo repositorio y no añadáis bibliotecas.

## 3. Tareas obligatorias

### Tarea 1. Organizar el estado

<!-- Adaptación a tareas: estado compartido e identificadores locales. -->
1. Utilizad el tipo `Task` de la Actividad 2: identificador numérico, texto y estado booleano de finalización.
2. Inicializad el estado con las tareas locales existentes y situadlo donde se pueda compartir con formulario, lista y estadísticas. Pasad datos y funciones mediante props tipadas.
3. Actualizad arrays y objetos **sin mutarlos**: cread nuevos valores en lugar de modificar los originales. Cuando el nuevo estado dependa del anterior, utilizad una función de actualización.
4. Generad identificadores únicos entre las tareas presentes, también después de añadir o eliminar; no uséis el índice del array como identificador.

### Tarea 2. Gestionar tareas y estadísticas

<!-- Adaptación a tareas: acciones y cálculo de progreso. -->
- Añadid una tarea válida con el texto sin espacios en los extremos y estado inicial pendiente.
- Permitid marcar y desmarcar cada tarea; mostrad su estado mediante texto y no solo mediante color.
- Permitid eliminar una tarea concreta, sin afectar a las demás.
- Calculad total, completadas y porcentaje a partir del estado actual, sin guardar estadísticas independientes. Redondead con `Math.round`; si no hay tareas, mostrad 0 % y un mensaje de lista vacía.
- No eliminéis controles ni estilos accesibles necesarios de la actividad anterior.

### Tarea 3. Formulario controlado y validación

<!-- Adaptación a tareas: formulario y validación Unicode. -->
Incluid un campo de texto con etiqueta visible y un botón de envío. Gestionad su valor con estado y evitad la recarga al enviarlo.

Tras aplicar `trim()`, rechazad el texto vacío, compuesto solo por espacios o sin ninguna letra o número. Utilizad una expresión regular que reconozca letras y números Unicode, como `/[\p{L}\p{N}]/u`. Se admiten tildes y signos junto a letras o números; esta regla no comprueba que la tarea tenga sentido.

Si hay un error, mostrad un mensaje asociado al campo, señalad su estado inválido y conservad el valor introducido. Si el envío es válido, añadid la tarea, retirad el error y limpiad el campo. Indicad que el campo es obligatorio de forma visible y semántica. Podéis usar `noValidate` para gestionar mensajes propios, comprobando también los valores vacíos.

La validación del cliente no sustituye la del servidor, que se trabajará al implementar la API.

### Tarea 4. Accesibilidad, pruebas y documentación

<!-- Adaptación a tareas: controles accesibles y pruebas de interacción. -->
Usad controles reales con nombres comprensibles, `type="button"` para acciones que no envían el formulario y `type="submit"` para el envío. Permitid operar con teclado, mantened el foco visible y asociad los errores al campo.

Ejecutad `npm run build` desde `frontend/`. En `docs/actividad4-interaccion.md`, explicad dónde vive el estado, cómo se actualiza sin mutarlo, cómo llegan las acciones a los componentes y cómo funcionan `click`, `change`, `submit`, `preventDefault()` y la expresión regular. Diferenciad los atributos de eventos HTML de los manejadores JSX.

Registrad datos, resultados esperados y observados, capturas de la lista y del error, pruebas con teclado y puntero, móvil y escritorio, resultado del build e incidencias o su ausencia.

| Prueba | Resultado esperado |
|---|---|
| Añadir `  Revisar documentación  ` | Aparece una tarea pendiente con texto recortado e identificador distinto a los existentes |
| Añadir otra tarea y eliminar una diferente | La tarea seleccionada desaparece; las restantes conservan sus datos e identificadores |
| Completar y desmarcar una tarea | Su estado y las estadísticas cambian en ambos sentidos |
| Cuatro tareas, dos completadas | Total 4, completadas 2 y progreso 50 % |
| Tres tareas, una completada | Progreso 33 % |
| Eliminar la última tarea | Mensaje de lista vacía y estadísticas 0, 0 y 0 % |
| Enviar vacío, espacios o `!!!` | Error asociado; se conserva el valor y no se añade ninguna tarea |
| Enviar `Revisar documentación` o `123` | Se añade la tarea y se limpia el campo |
| Recargar tras realizar cambios | Se recuperan los datos iniciales; los cambios en memoria desaparecen |
| Usar Tab y activar controles con teclado | Foco visible y acciones utilizables |

## 4. Entrega

<!-- Adaptación a tareas: entrega y comprobaciones del gestor en memoria. -->
Partid del estado final de la Actividad 3; si no está integrado en `develop`, cread `features/Actividad4` desde su commit final. Realizad allí los commits y abrid pull requests a `develop` y `master`, dejándolas abiertas para revisión según la Actividad 1; indicad si contienen commits anteriores.

Entregad enlace al repositorio, código, `docs/actividad4-interaccion.md` y capturas. No incluyáis `.env`, credenciales ni datos personales reales.

Antes de entregar, comprobad alta, cambio de estado, eliminación, estadísticas, lista vacía, validación, conservación de entradas inválidas, navegación con teclado, diseño adaptable, modo oscuro y build correcto.

## 5. Criterios de evaluación

<!-- Adaptación a tareas: criterios asociados a eventos y formularios. -->
La actividad aporta evidencias parciales de [RAS.md](../RAS.md): **DWC RA5 a, b y c** (eventos HTML y React), **DWC RA5 d, e, f y g** (acciones, formularios y expresión regular), **DWC RA5 h** (pruebas), **DWC RA6 e** (acciones asociadas a eventos) y **DIW RA6 c y d** (adecuación y periféricos). No implica la adquisición completa de cada criterio.

## 6. Rúbrica

<!-- Adaptación a tareas: valoración de acciones, formulario y pruebas. -->
Valorad cada fila de **0 a 4** y calculad `nivel / 4 × peso`; la suma máxima es **100 puntos**. Los pesos son una propuesta y su aplicación a los módulos corresponde a la programación docente.

| CCEE y peso | 4 — Completo | 3 — Adecuado | 2 — Parcial | 1 — Inicial | 0 — Sin evidencia |
|---|---|---|---|---|---|
| DWC5 a, b, c · 10 | Explica HTML y JSX y distingue y localiza los tres eventos pedidos | Explicación correcta con una omisión menor | Identifica eventos, pero explica solo parte | Menciona eventos sin explicar su uso | No identifica eventos |
| DWC5 d y DWC6 e · 25 | Alta, estado, eliminación y estadísticas correctos, incluidos casos límite | Recorrido principal correcto con un fallo menor | Algunas acciones funcionan parcialmente | Hay manejadores, pero apenas responde | No hay acciones funcionales |
| DWC5 e · 10 | Campo y envío controlados, etiquetados y explicados | Funcionan con una omisión menor | Formulario parcialmente funcional | No se gestiona correctamente el envío | No hay formulario utilizable |
| DWC5 f · 15 | Valida entradas, conserva las inválidas y limpia el campo tras el alta | Validación correcta con un fallo menor | Valida solo parte de las reglas | No controla los casos principales | No valida mediante eventos |
| DWC5 g · 10 | Usa una expresión correcta para letras y números Unicode, prueba y explica su alcance | Expresión correcta con una omisión menor | Expresión o comprobación incompleta | Intento que no cumple la regla | No utiliza expresión regular |
| DWC5 h · 15 | Documenta pruebas, resultados observados, build e incidencias o su ausencia | Recorrido principal documentado con una omisión menor | Faltan varias pruebas o resultados | Evidencias mínimas | No prueba ni documenta |
| DIW6 d · 10 | Comprueba teclado y puntero, con foco visible y acciones utilizables | Ambas comprobaciones con un detalle menor | Solo comprueba uno o quedan acciones inaccesibles | Comprobación mínima | No comprueba navegación |
| DIW6 c · 5 | Interfaz y errores claros en móvil, escritorio y modo oscuro | Adecuada con un detalle menor | Problemas de legibilidad en algún entorno | Interacción confusa | No adapta la interfaz |
