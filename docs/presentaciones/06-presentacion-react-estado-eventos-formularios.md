# Presentación: React, estado, eventos y formularios

## Instrucciones generales para Gamma

<!-- Adaptación a tareas: hilo conductor y tipo Task compartido. -->
Genera una presentación en español para alumnado de segundo de DAW, curso 2026/2027. Dirígete al alumnado en segunda persona del plural («vosotros») y utiliza un tono claro y cercano.

Prepara **una diapositiva por cada bloque numerado**, con poco texto, esquemas sencillos y fragmentos de código legibles. Duración orientativa: 30–40 minutos más preguntas.

Da por conocidos HTML, JavaScript, TypeScript, componentes, props y Tailwind CSS. Usa como hilo conductor la lista de tareas individual de las actividades 2 y 3. En esta presentación añadimos interacción y un formulario **en el cliente**, con datos locales.

Trata los fragmentos como ejemplos didácticos, no como una aplicación lista para copiar. Usa `Task` con `id: number`, `text: string` y `completed: boolean`, como en la presentación anterior. No introduzcas librerías adicionales, `useEffect`, persistencia, peticiones HTTP ni autenticación.

## 1. De la lista estática a la interacción

<!-- Adaptación a tareas: alta, finalización, eliminación y estadísticas. -->
Presenta el título **«React: estado, eventos y formularios»** y el subtítulo «Proyecto Intermodular · 2.º DAW · 2026/2027».

Representa el recorrido: **escribir una tarea → validar y añadir → actualizar la lista y las estadísticas**. Mostrad también cómo marcarla como completada y eliminarla.

Aclara que todo ocurre en el navegador; conectar el cliente con Laravel se estudiará más adelante.

## 2. Props, estado y renderizado

<!-- Adaptación a tareas: ejemplos de props, estado y valores derivados. -->
Recuerda que las **props** llegan desde un componente padre. El **estado** es información que React conserva entre renderizados y que un componente puede actualizar.

Utiliza ejemplos:

- Props: texto y estado que recibe una tarea.
- Estado: lista actual de tareas y texto del formulario.
- Valores derivados: total, completadas y porcentaje calculados a partir de la lista.

Explica que, al actualizar el estado, React vuelve a renderizar los componentes afectados y actualiza el DOM según corresponda. No es necesario manipular manualmente el DOM para mostrar los cambios.

## 3. `useState`: recordar un valor

Muestra este ejemplo independiente:

```tsx
import { useState } from 'react'

function Contador() {
  const [cantidad, setCantidad] = useState(0)

  return (
    <button type="button" onClick={() => setCantidad(cantidad + 1)}>
      Cantidad: {cantidad}
    </button>
  )
}
```

Identifica el valor inicial, el valor actual y la función de actualización. Explica que un hook se llama en el nivel superior del componente, no dentro de condiciones o bucles.

Aclara que el estado es una instantánea del renderizado actual: llamar a `setCantidad` solicita otro renderizado, no cambia inmediatamente la variable de ese renderizado.

## 4. Eventos en React

Explica qué es un evento y diferencia ejemplos habituales:

- `onClick`: pulsar un botón.
- `onChange`: cambiar un campo controlado.
- `onSubmit`: enviar un formulario.
- `onFocus` y `onBlur`: entrar o salir de un campo.
- `onKeyDown`: pulsar una tecla cuando sea necesario.

Compara `onClick={gestionarClick}` con `onClick={gestionarClick()}`: en el primer caso se pasa la función; en el segundo se ejecuta durante el renderizado. Usa un botón real para las acciones, de modo que también pueda activarse con teclado.

## 5. Cuando el nuevo estado depende del anterior

Muestra:

```tsx
setCantidad((anterior) => anterior + 1)
```

Explica que la función recibe el estado anterior pendiente y resulta adecuada cuando el siguiente valor depende del anterior, incluidas varias actualizaciones agrupadas.

Contrasta esta forma con `setCantidad(cantidad + 1)` del ejemplo anterior, que utiliza el valor de la instantánea actual. No modifiques directamente la variable de estado.

## 6. Las tareas: ¿dónde vive el estado?

<!-- Adaptación a tareas: distribución del estado y las acciones. -->
Representa:

```text
App (tareas y texto del formulario)
├── FormularioTarea → acción «Añadir»
├── ListaTareas → Tarea → acciones completar y eliminar
└── Estadisticas → total, completadas y porcentaje
```

Explica que el estado compartido puede situarse en el componente común más cercano. El padre pasa datos y funciones por props; el hijo comunica la acción invocando la función recibida.

Aclara que en este ejemplo las tareas se mantienen solo en memoria: al recargar la página vuelven a su estado inicial.

## 7. Tipar la lista de tareas

<!-- Adaptación a tareas: modelo Task y estado tipado. -->
Muestra un modelo reducido, como ejemplo independiente:

```tsx
type Task = {
  id: number
  text: string
  completed: boolean
}

const [tareas, setTareas] = useState<Task[]>([])
```

Explica que cada tarea reúne identificador, texto y estado de finalización. El array vacío necesita un tipo para que TypeScript conozca los elementos previstos. Se pueden usar como estado inicial las tareas locales de la actividad anterior.

## 8. Añadir sin mutar el estado

<!-- Adaptación a tareas: creación inmutable e identificador local. -->
Presenta un fragmento ilustrativo: `textoLimpio` es el texto del formulario, previamente validado y recortado, y `Task` es el tipo de la diapositiva anterior.

```tsx
setTareas((actual) => {
  const id = Math.max(0, ...actual.map((tarea) => tarea.id)) + 1
  return [...actual, { id, text: textoLimpio, completed: false }]
})
```

Explica que el identificador es único entre las tareas presentes en este ejemplo local y que se calcula dentro de la actualización. El operador de expansión crea un nuevo array; evitad modificar el anterior con `push`. En una aplicación persistente será el servidor quien gestione los identificadores.

## 9. Completar, eliminar y calcular estadísticas

<!-- Adaptación a tareas: actualización inmutable, eliminación y progreso derivado. -->
Muestra cómo marcar o desmarcar una tarea. `id` representa el identificador recibido de la acción:

```tsx
setTareas((actual) =>
  actual.map((tarea) =>
    tarea.id === id ? { ...tarea, completed: !tarea.completed } : tarea
  )
)
```

Muestra por separado la acción de eliminar:

```tsx
setTareas((actual) => actual.filter((tarea) => tarea.id !== id))
```

Aclara que son dos acciones distintas: `map` crea un array y copia el objeto modificado; `filter` crea otro sin la tarea eliminada.

Muestra los valores derivados:

```tsx
const total = tareas.length
const completadas = tareas.filter((tarea) => tarea.completed).length
const porcentaje = total === 0 ? 0 : Math.round((completadas / total) * 100)
```

Explica por qué no hace falta guardar las estadísticas en otro estado y cómo se evita dividir entre cero.

## 10. Formularios controlados

<!-- Adaptación a tareas: campo controlado para el texto de la tarea. -->
Muestra un campo de texto:

```tsx
const [texto, setTexto] = useState('')

<label htmlFor="texto">Nueva tarea</label>
<input
  id="texto"
  value={texto}
  onChange={(evento) => setTexto(evento.target.value)}
/>
```

Explica que React muestra `value` a partir del estado y que `onChange` actualiza ese estado al escribir. El `label` se asocia al campo mediante `htmlFor` e `id`.

Menciona que un checkbox controlado usa `checked` y `evento.target.checked`, en lugar de `value`.

## 11. Enviar el formulario

Muestra un ejemplo de manejador con TypeScript:

```tsx
import type { FormEvent } from 'react'

function gestionarEnvio(evento: FormEvent<HTMLFormElement>) {
  evento.preventDefault()
  // Comprobar los datos y mostrar el resultado en el cliente.
}
```

Indica que se conecta mediante `<form onSubmit={gestionarEnvio}>` y un botón `type="submit"`. `preventDefault()` evita el envío tradicional y la recarga asociados a ese evento; no envía datos a Laravel.

Explica que la validación nativa del navegador puede impedir que se dispare `onSubmit`. Para el ejemplo de validación propia de la siguiente diapositiva, usad `noValidate` en el formulario y mostrad mensajes propios; no eliminéis los atributos semánticos.

## 12. Validar con eventos y expresiones regulares

<!-- Adaptación a tareas: validación Unicode de letras o números. -->
Usa una expresión que exija **al menos una letra o un número Unicode** después de recortar espacios:

```tsx
const textoLimpio = texto.trim()
const textoValido = /[\p{L}\p{N}]/u.test(textoLimpio)

if (!textoValido) {
  setErrorTexto('Introducid una tarea con alguna letra o número.')
  return
}

setErrorTexto('')
```

Explica `\p{L}` para letras, `\p{N}` para números, los corchetes como alternativas y `u` para propiedades Unicode. Se busca alguna coincidencia en todo el texto: admite acentos y también signos junto a letras o números, pero rechaza cadenas vacías, espacios o solo signos. No comprueba que la tarea tenga sentido.

Indicad que la comprobación puede ejecutarse al enviar y, si se desea, al perder el foco. Conservad el valor introducido si hay errores; no borréis el formulario automáticamente.

## 13. Mensajes accesibles

<!-- Adaptación a tareas: asociación del error al campo de tarea. -->
Muestra un campo con su mensaje de error:

```tsx
<label htmlFor="texto">Nueva tarea</label>
<input
  id="texto"
  value={texto}
  onChange={(evento) => setTexto(evento.target.value)}
  required
  aria-invalid={Boolean(errorTexto)}
  aria-describedby={errorTexto ? 'error-texto' : undefined}
/>
{errorTexto && <p id="error-texto">{errorTexto}</p>}
```

Explica que el mensaje se asocia al campo y que el error no debe comunicarse solo por color. Recordad comprobar la navegación con teclado y el foco visible, también en modo oscuro.

La validación del cliente mejora la experiencia, pero **no sustituye la validación ni las reglas de negocio del servidor** cuando exista una API.

## 14. Pruebas y depuración

<!-- Adaptación a tareas: pruebas de acciones, lista vacía y validación. -->
Propón una tabla de comprobaciones con resultado esperado:

| Acción | Resultado esperado |
|---|---|
| Añadir `Estudiar React` | Nueva tarea pendiente y estadísticas actualizadas |
| Completar y volver a marcar una tarea | Cambia su estado y se recalcula el progreso |
| Eliminar la última tarea | Lista vacía, total y porcentaje cero |
| Enviar espacios o `!!!` | Error visible; se conserva el valor |
| Enviar `Revisar documentación` | Se añade una tarea con el texto recortado |
| Navegar con Tab | Orden lógico y foco visible |

Añade que deben probarse identificadores únicos entre tareas presentes y visualización en móvil y escritorio. Consultad la consola del navegador y ejecutad `npm run build` desde `frontend/`; registrad los resultados y las incidencias.

## 15. Actividad 4: interacción y tareas

<!-- Adaptación a tareas: alcance de la actividad interactiva en memoria. -->
Presenta como siguiente paso **continuar la lista de tareas de la Actividad 3**:

- Añadir y eliminar tareas y marcar o desmarcar su finalización.
- Mostrar total, completadas, porcentaje y estado de lista vacía.
- Crear un formulario controlado con validación y una expresión regular.
- Mostrar errores comprensibles sin perder los datos introducidos.
- Probar, documentar y conservar el diseño responsive y accesible.

Indicad que el enunciado y los criterios concretos de entrega se facilitarán en la actividad; no inventes plazos ni ponderaciones.

## 16. Comprobación de comprensión

<!-- Adaptación a tareas: preguntas sobre inmutabilidad y validación. -->
Cierra con estas preguntas:

1. ¿En qué se diferencian props y estado?
2. ¿Por qué copiamos el array y el objeto al actualizar una tarea?
3. ¿Cuándo usaríais una función con el estado anterior?
4. ¿Qué comprueba `/[\p{L}\p{N}]/u` y qué no comprueba?
5. ¿Por qué validar en el navegador no basta para una aplicación real?

Proponed: **«Comprobad las acciones y el formulario con datos válidos e inválidos y explicad cómo cambian la lista y las estadísticas»**.

---

## Notas para el tutor — no incluir en la presentación

<!-- Adaptación a tareas: precisión sobre datos en memoria. -->
- Los fragmentos son independientes y muestran conceptos, no una solución completa de la Actividad 4.
- La presentación contribuye especialmente a **DWC RA5** y a la asociación de acciones a eventos de **DWC RA6**. Las evidencias y la valoración de CCEE se concretarán en el enunciado de la actividad; asistir a la presentación no demuestra su adquisición.
- Las tareas viven en memoria y se pierden los cambios al recargar. La comunicación asíncrona y la validación del servidor se abordarán después.

### Material de apoyo

- [Presentación de componentes y TypeScript](./04-presentacion-react-componentes-typescript.md).
- [Presentación de Tailwind CSS](./05-presentacion-tailwind-layout-responsive-estados.md).
- [Planificación de presentaciones y actividades](../planificacion-presentaciones-actividades.md).
- [Resultados de aprendizaje y criterios](../RAS.md).
- [React: responder a eventos](https://react.dev/learn/responding-to-events).
- [React: estado de un componente](https://react.dev/learn/state-a-components-memory).
- [React: actualizar arrays en el estado](https://react.dev/learn/updating-arrays-in-state).
- [React: formularios con input](https://react.dev/reference/react-dom/components/input).
- [MDN: expresiones regulares](https://developer.mozilla.org/es/docs/Web/JavaScript/Guide/Regular_expressions).

Este documento contiene los prompts para generar la presentación en Gamma, no la presentación ya generada.
