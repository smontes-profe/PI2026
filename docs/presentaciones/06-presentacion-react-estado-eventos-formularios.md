# Presentación: React, estado, eventos y formularios

## Instrucciones generales para Gamma

Genera una presentación en español para alumnado de segundo de DAW, curso 2026/2027. Dirígete al alumnado en segunda persona del plural («vosotros») y utiliza un tono claro y cercano.

Prepara **una diapositiva por cada bloque numerado**, con poco texto, esquemas sencillos y fragmentos de código legibles. Duración orientativa: 30–40 minutos más preguntas.

Da por conocidos HTML, JavaScript, TypeScript, componentes, props y Tailwind CSS. Usa como hilo conductor el catálogo individual de las actividades 2 y 3. En esta presentación añadimos un carrito y un formulario **en el cliente**, con datos locales.

Trata los fragmentos como ejemplos independientes, no como una aplicación lista para copiar. No introduzcas librerías adicionales, `useEffect`, persistencia, peticiones HTTP ni autenticación. No afirmes que se realiza un pedido o pago real.

## 1. Del catálogo estático a la interacción

Presenta el título **«React: estado, eventos y formularios»** y el subtítulo «Proyecto Intermodular · 2.º DAW · 2026/2027».

Representa el recorrido: **pulsar «Añadir» → actualizar el carrito → mostrar cantidad y total**. Después, una persona completa un formulario y recibe mensajes de validación.

Aclara que todo ocurre en el navegador; conectar el cliente con Laravel se estudiará más adelante.

## 2. Props, estado y renderizado

Recuerda que las **props** llegan desde un componente padre. El **estado** es información que React conserva entre renderizados y que un componente puede actualizar.

Utiliza ejemplos:

- Props: nombre y precio que recibe una tarjeta.
- Estado: productos y cantidades del carrito.
- Valor derivado: total calculado a partir del carrito.

Explica que, al actualizar el estado, React vuelve a renderizar los componentes afectados y actualiza el DOM según corresponda. No es necesario manipular manualmente el DOM para mostrar la cantidad.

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

## 6. El carrito: ¿dónde vive el estado?

Representa:

```text
App (estado del carrito)
├── ListaProductos → TarjetaProducto → acción «Añadir»
└── Carrito → cantidades y total
```

Explica que el estado compartido puede situarse en el componente común más cercano. El padre pasa datos y funciones por props; el hijo comunica la acción invocando la función recibida.

Aclara que en este ejemplo el carrito se mantiene solo en memoria: al recargar la página vuelve a su estado inicial.

## 7. Tipar las líneas del carrito

Muestra un modelo reducido, como ejemplo independiente:

```tsx
type Producto = {
  id: number
  nombre: string
  precio: number
}

type LineaCarrito = {
  producto: Producto
  cantidad: number
}

const [carrito, setCarrito] = useState<LineaCarrito[]>([])
```

Explica que cada línea reúne un producto y su cantidad. El catálogo existente puede tener más campos, como `disponible` e imagen. El array vacío necesita un tipo para que TypeScript conozca los elementos previstos.

## 8. Añadir sin mutar el estado

Presenta un fragmento ilustrativo: `producto` es el producto seleccionado y `LineaCarrito` es el tipo de la diapositiva anterior.

```tsx
setCarrito((actual) => {
  const existe = actual.some((linea) => linea.producto.id === producto.id)

  return existe
    ? actual.map((linea) =>
        linea.producto.id === producto.id
          ? { ...linea, cantidad: linea.cantidad + 1 }
          : linea
      )
    : [...actual, { producto, cantidad: 1 }]
})
```

Explica el recorrido para un producto nuevo y para uno ya añadido. `map` y el operador de expansión crean nuevos valores; evitad modificar el array o sus objetos directamente con `push` o asignaciones.

## 9. Cantidades, eliminación y total

Usa un esquema del carrito con botones para aumentar, reducir y eliminar. Plantea una regla coherente de ejemplo: **si al reducir la cantidad llegamos a cero, eliminamos la línea**.

Muestra el total derivado:

```tsx
const total = carrito.reduce(
  (suma, linea) => suma + linea.producto.precio * linea.cantidad,
  0
)
```

Explica por qué no hace falta guardar también el total en otro estado. Indicad que este cálculo es una simplificación didáctica: las cantidades monetarias y las reglas definitivas deberán tratarse adecuadamente en el servidor.

## 10. Formularios controlados

Muestra un campo de texto:

```tsx
const [nombre, setNombre] = useState('')

<label htmlFor="nombre">Nombre</label>
<input
  id="nombre"
  value={nombre}
  onChange={(evento) => setNombre(evento.target.value)}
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

Usa un **código postal de ejemplo de cinco dígitos**, sin afirmar que el patrón comprueba que exista:

```tsx
const codigo = codigoPostal.trim()
const codigoValido = /^[0-9]{5}$/.test(codigo)

if (!codigoValido) {
  setErrorCodigo('Introducid cinco dígitos.')
  return
}

setErrorCodigo('')
```

Explica `^` y `$` como límites, `[0-9]` como dígito y `{5}` como repetición exacta. La expresión comprueba solo el formato, no la existencia ni la validez postal del código.

Indicad que la comprobación puede ejecutarse al enviar y, si se desea, al perder el foco. Conservad el valor introducido si hay errores; no borréis el formulario automáticamente.

## 13. Mensajes accesibles

Muestra un campo con su mensaje de error:

```tsx
<label htmlFor="codigo">Código postal</label>
<input
  id="codigo"
  value={codigoPostal}
  onChange={(evento) => setCodigoPostal(evento.target.value)}
  aria-invalid={Boolean(errorCodigo)}
  aria-describedby={errorCodigo ? 'error-codigo' : undefined}
/>
{errorCodigo && <p id="error-codigo">{errorCodigo}</p>}
```

Explica que el mensaje se asocia al campo y que el error no debe comunicarse solo por color. Recordad comprobar la navegación con teclado y el foco visible, también en modo oscuro.

La validación del cliente mejora la experiencia, pero **no sustituye la validación ni las reglas de negocio del servidor** cuando exista una API.

## 14. Pruebas y depuración

Propón una tabla de comprobaciones con resultado esperado:

| Acción | Resultado esperado |
|---|---|
| Añadir el mismo producto dos veces | Una línea con cantidad 2 |
| Reducir una línea de cantidad 1 | La línea desaparece |
| Carrito vacío | Mensaje claro y total cero |
| Enviar `12a45` como código postal | Error visible; se conserva el valor |
| Enviar `12345` | Se acepta el formato, sin realizar un pedido real |
| Navegar con Tab | Orden lógico y foco visible |

Añade que deben probarse cantidades, total y visualización en móvil y escritorio. Consultad la consola del navegador y ejecutad `npm run build` desde `frontend/`; registrad los resultados y las incidencias.

## 15. Actividad 4: interacción y carrito

Presenta como siguiente paso **continuar el catálogo de la Actividad 3**:

- Añadir y eliminar productos y modificar cantidades.
- Mostrar el total calculado y el estado de carrito vacío.
- Crear un formulario controlado con validación y una expresión regular.
- Mostrar errores comprensibles sin perder los datos introducidos.
- Probar, documentar y conservar el diseño responsive y accesible.

Indicad que el enunciado y los criterios concretos de entrega se facilitarán en la actividad; no inventes plazos ni ponderaciones.

## 16. Comprobación de comprensión

Cierra con estas preguntas:

1. ¿En qué se diferencian props y estado?
2. ¿Por qué copiamos el array al actualizar el carrito?
3. ¿Cuándo usaríais una función con el estado anterior?
4. ¿Qué comprueba `/^[0-9]{5}$/` y qué no comprueba?
5. ¿Por qué validar en el navegador no basta para una aplicación real?

Proponed: **«Comprobad el carrito y el formulario con datos válidos e inválidos y explicad cómo cambia la interfaz»**.

---

## Notas para el tutor — no incluir en la presentación

- Los fragmentos son independientes y muestran conceptos, no una solución completa de la Actividad 4.
- La presentación contribuye especialmente a **DWC RA5** y a la asociación de acciones a eventos de **DWC RA6**. Las evidencias y la valoración de CCEE se concretarán en el enunciado de la actividad; asistir a la presentación no demuestra su adquisición.
- El carrito vive en memoria; no se guardan datos ni se efectúan pedidos o pagos. La comunicación asíncrona y la validación del servidor se abordarán después.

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
