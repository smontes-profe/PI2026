# Actividad 4: interacción, carrito y formularios con React

## 1. Presentación

Continuaréis el catálogo individual de la Actividad 3 para añadir un carrito y un formulario de datos de envío. Utilizaréis React, TypeScript y Tailwind CSS, conservando los componentes, los productos locales y el diseño adaptable que ya habéis creado.

Todo funcionará **en el navegador y en memoria**: al recargar la página se perderán el carrito y los datos del formulario. No conectaréis todavía Laravel ni MySQL, ni implementaréis pagos o pedidos reales.

## 2. Objetivos

Al finalizar, deberéis ser capaces de:

- Gestionar estado y eventos en componentes React.
- Compartir el estado entre componentes mediante props y funciones.
- Añadir, actualizar y eliminar elementos sin modificar directamente el estado.
- Crear formularios controlados con validación y expresiones regulares.
- Mostrar errores y resultados accesibles sin perder los datos introducidos.
- Probar y documentar el comportamiento de la aplicación.

## 3. Punto de partida

Revisad la [presentación sobre estado, eventos y formularios].

Trabajaréis sobre el mismo repositorio y mantendréis el catálogo, sus datos locales, la semántica HTML y el diseño responsive y oscuro. No necesitáis añadir librerías.

## 4. Tareas obligatorias

### Tarea 1. Organizar el estado del carrito

1. Definid un tipo para representar cada línea del carrito: producto y cantidad.
2. Situad el estado en un componente que pueda compartirlo con las tarjetas y el carrito.
3. Pasad datos y funciones mediante props tipadas. Explicad en la documentación dónde vive el estado y cómo llega la acción de añadir desde una tarjeta.
4. Actualizad arrays y objetos sin mutarlos directamente (es decir, sin modificar los arrays originales). Cuando el nuevo estado dependa del anterior, utilizad una función de actualización.

### Tarea 2. Añadir y modificar productos

Implementad las siguientes reglas:

- Al añadir un producto disponible por primera vez, cread una línea con cantidad 1.
- Al añadirlo de nuevo, aumentad la cantidad de esa línea; no creéis otra línea del mismo producto.
- Permitid aumentar y reducir la cantidad desde el carrito. Al reducir una línea de cantidad 1, eliminadla.
- Permitid eliminar una línea directamente, sea cual sea su cantidad.
- No permitáis añadir productos marcados como no disponibles. Mostrad su estado y deshabilitad el botón correspondiente. Si vuestros datos no incluyen ninguno, añadid uno de prueba.
- Mostrad el nombre, precio unitario, cantidad y subtotal de cada línea, además del total del carrito.
- Cuando no haya productos, mostrad un mensaje de carrito vacío y un total de cero.

Calculad los subtotales y el total a partir de las líneas actuales; no mantengáis un segundo estado independiente para el total. Mostrad importes en euros con dos decimales y comprobad el resultado con vuestros datos. El cálculo es una simplificación didáctica, no una liquidación real.

### Tarea 3. Crear un formulario controlado

Incluid un formulario de registro con:

- **email:** obligatorio; tras eliminar espacios de los extremos, no puede quedar vacío.
- **Código postal:** obligatorio; tras eliminar espacios de los extremos, debe contener exactamente cinco dígitos mediante una expresión regular, por ejemplo `/^[0-9]{5}$/`. Esta comprobación solo valida el formato.
- Otros no obligatorios (al menos un par, por ejemplo nombre y apellidos).

Asociad etiquetas visibles a los campos y gestionad sus valores con estado de React. Al enviar el formulario:

1. Evitad la recarga de la página.
2. Comprobad la validez de ambos campos y mostrad junto a cada campo un mensaje concreto si no cumple su regla.
3. Conservad todos los valores introducidos cuando haya errores.
4. Si ambos campos son válidos, retirad los errores y mostrad un mensaje como «Datos válidos para la simulación». No afirméis que se ha realizado un pedido.
5. Si después de un envío válido modificáis algún campo, retirad el mensaje de éxito hasta que se vuelva a validar.

Podéis utilizar `noValidate` en el formulario para controlar los mensajes propios; en ese caso, comprobad también los campos vacíos desde el manejador. Indicad los campos obligatorios de forma visible y semántica.

### Tarea 4. Accesibilidad e interfaz

- Utilizad botones reales y especificad `type="button"` en las acciones del carrito que no envíen el formulario.
- Haced que las acciones, los campos y el envío sean utilizables con teclado, con foco visible y nombres comprensibles.
- Asociad cada mensaje de error a su campo y señalad el estado inválido. No comuniquéis los errores únicamente mediante color.
- Conservad el diseño adaptable, la legibilidad y el modo oscuro de la actividad anterior.
- No añadáis `useEffect`, persistencia, llamadas HTTP ni lógica de pago para resolver esta actividad.

La validación del cliente mejora la experiencia, pero no sustituye la validación del servidor, que se trabajará cuando se implemente la API.

### Tarea 5. Probar y documentar

Comprobad el funcionamiento en el navegador y ejecutad desde `frontend/`:

```powershell
npm run build
```

En `docs/actividad4-interaccion.md`, dentro de vuestro repositorio, registrad:

1. Cómo se organizan el estado y las funciones compartidas; señalad los componentes y archivos relevantes.
2. Qué eventos habéis utilizado y dónde: incluid `click`, `change` y `submit`, su propósito y las diferencias entre el atributo de evento en HTML y el manejador pasado en JSX.
3. Cómo funcionan el formulario controlado, la expresión regular y `preventDefault()`. Explicad qué comprueba la expresión y qué no.
4. Las pruebas de la tabla siguiente: datos, resultado esperado y resultado observado. Añadid capturas del carrito y del formulario con errores.
5. Las comprobaciones con teclado y puntero y en móvil y escritorio, el resultado del build y las incidencias o soluciones. Si no hubo incidencias, indicadlo.

Usad los precios reales de vuestro catálogo para anotar los importes esperados:

| Prueba | Resultado esperado |
|---|---|
| Añadir un producto disponible dos veces | Una línea, cantidad 2 y subtotal igual a dos veces su precio |
| Añadir otro producto disponible | Dos líneas y total igual a la suma de sus subtotales |
| Reducir una línea de cantidad 2 y después de cantidad 1 | Primero queda cantidad 1; después desaparece la línea y se recalcula el total |
| Eliminar la última línea | Carrito vacío y total cero |
| Intentar añadir un producto no disponible | Control deshabilitado y carrito sin cambios |
| Enviar nombre vacío y código `12a45` | Dos errores específicos; se conservan los valores |
| Enviar nombre no vacío y código `12345` | Se acepta el formato y aparece el mensaje de simulación |
| Modificar un campo después de un envío válido | Desaparece el mensaje de éxito hasta la siguiente validación |
| Recorrer controles con Tab y activar acciones con teclado | Foco visible y acciones utilizables |

Comprobad también un código vacío, uno de cuatro dígitos y uno de seis. Si usáis espacios alrededor de un dato válido, verificad que se eliminan para validarlo sin perder el texto de un envío inválido.

## 5. Entrega

Seguid el flujo de las actividades anteriores:

- Partid del estado final de la Actividad 3. Si sus cambios aún no están incorporados a `develop`, cread `features/Actividad4` desde el commit que los contiene, para no perder el trabajo previo.
- Realizad los commits de esta actividad en `features/Actividad4`.
- Abrid las pull requests hacia `develop` y `master` según las instrucciones de la Actividad 1 y dejadlas abiertas para revisión. Si contienen commits anteriores aún no integrados, indicadlo en la descripción.
- Entregad el enlace al repositorio, el código, el documento de pruebas y las capturas. No incluyáis `.env`, credenciales ni datos personales reales.

Antes de entregar, comprobad:

- [ ] Se conserva el catálogo de la Actividad 3 y sus productos no disponibles no se pueden añadir.
- [ ] El carrito añade, agrupa, modifica y elimina líneas correctamente.
- [ ] Los subtotales, el total y el carrito vacío se actualizan.
- [ ] Los campos controlados muestran errores, conservan sus valores y validan el código postal con una expresión regular.
- [ ] El mensaje de simulación aparece solo tras una validación correcta y desaparece al modificar los datos.
- [ ] Se puede navegar y actuar con teclado; los errores están asociados a sus campos.
- [ ] El catálogo sigue siendo legible en móvil, escritorio y modo oscuro.
- [ ] El build termina sin errores y las pruebas y decisiones están documentadas.

## 6. Criterios de evaluación

La rúbrica recoge evidencias parciales de los criterios de [RAS.md](../RAS.md):

- **DWC RA5 a, b y c:** reconocimiento de eventos en HTML y React y distinción de tipos de eventos.
- **DWC RA5 d, e, f y g:** captura de eventos, uso y validación de formularios y expresiones regulares.
- **DWC RA5 h:** pruebas y documentación del código.
- **DWC RA6 e:** asociación de acciones a eventos que actualizan la interfaz.
- **DIW RA6 c y d:** adecuación de la interfaz y comprobación de la navegación con distintos periféricos.

La actividad aporta evidencias de estos criterios; no implica que todos queden completamente adquiridos o evaluados.

## 7. Rúbrica

Cada fila se valora de **0 a 4**. Calculad sus puntos como `nivel / 4 × peso` y sumad las filas: el máximo es **100 puntos**. Los pesos son una propuesta para esta actividad; su aplicación a la calificación de los módulos corresponde a la programación docente.

| CCEE y peso | 4 — Completo | 3 — Adecuado | 2 — Parcial | 1 — Inicial | 0 — Sin evidencia |
|---|---|---|---|---|---|
| DWC5 a, b, c · 10 | Explica correctamente HTML y JSX, y distingue y localiza los tres eventos pedidos | Explicación correcta con una omisión menor | Identifica eventos, pero la comparación o las diferencias son incompletas | Menciona eventos sin explicar su uso | No identifica ni explica eventos |
| DWC5 d y DWC6 e · 25 | Las acciones del carrito actualizan correctamente las líneas, importes y controles, incluidos los casos límite | Funciona el recorrido principal con un fallo menor | Añadir y modificar funcionan parcialmente | Hay manejadores, pero el carrito apenas responde | No hay acciones funcionales |
| DWC5 e · 10 | Campos y envío controlados, etiquetados y explicados correctamente | Funcionan con una omisión menor en la explicación o etiquetas | El formulario funciona solo en parte | Hay campos, pero no se gestiona correctamente el envío | No hay formulario utilizable |
| DWC5 f · 15 | Valida ambos campos, conserva valores, muestra errores y gestiona correctamente el mensaje de simulación | Valida y muestra errores con un fallo menor | Valida solo parte de las reglas o pierde alguna información | La validación no controla los casos principales | No valida mediante eventos |
| DWC5 g · 10 | Usa una expresión regular correcta, prueba formatos válidos e inválidos y explica su alcance | Expresión correcta con una omisión menor en pruebas o explicación | La expresión o su comprobación es incompleta | Hay un intento que no cumple la regla | No utiliza expresión regular |
| DWC5 h · 15 | Documenta todas las pruebas, resultados observados, build y problemas o ausencia de ellos | Documenta el recorrido principal y el build con una omisión menor | Faltan varias pruebas o resultados | Evidencias mínimas sin resultados claros | No prueba ni documenta |
| DIW6 d · 10 | Comprueba y documenta navegación y acciones con teclado y puntero, con foco visible | Ambas comprobaciones funcionan con un detalle menor | Solo comprueba uno de los periféricos o quedan acciones inaccesibles | Comprobación mínima | No comprueba la navegación |
| DIW6 c · 5 | La interfaz y sus mensajes son claros y mantienen legibilidad en móvil, escritorio y modo oscuro | Adecuada con un detalle menor | Hay problemas de legibilidad en alguno de los entornos | La interacción resulta confusa o difícil de leer | No adapta la interfaz |

No se evalúa el resultado de un pago, la persistencia ni la integración con una API en esta actividad.
