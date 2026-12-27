# Presentación: React, componentes y TypeScript

## Instrucciones generales para Gamma

Genera una presentación en español para alumnado de segundo de DAW, curso 2026/2027. Usa un tono cercano, claro y realista y dirígete al alumnado en segunda persona del plural («vosotros»).

Prepara **una diapositiva por cada bloque numerado**, con poco texto, títulos claros y apoyos visuales sencillos. La duración orientativa es de 20–25 minutos más preguntas.

Da por conocidos los fundamentos de HTML, CSS y JavaScript. Explica los conceptos nuevos sin reproducir un curso completo de JavaScript moderno. El contexto continuo será el frontend del mini-proyecto: un catálogo de productos con opciones de filtrado y carrito.

Las imágenes deben representar el código o la interfaz como esquemas didácticos, no como una aplicación completa. No añadas bibliotecas, patrones, herramientas ni requisitos que no estén indicados.

## 1. React construye interfaces por componentes

Presenta el título **«React: componentes, props y TypeScript»** y el subtítulo «Proyecto Intermodular · 2.º DAW · 2026/2027».

Explica que React permite construir una interfaz como la composición de piezas reutilizables. Representa una pantalla de catálogo formada por:

- Cabecera.
- Buscador.
- Lista de categorías.
- Tarjetas de producto.
- Pie de página.

Indica que trabajaremos con una interfaz estática de datos locales y que la obtención desde Laravel se realizará en actividades posteriores.

## 2. Un componente es una función

Muestra un componente sencillo basado en una función de JavaScript:

```tsx
export default function Producto() {
  return (
    <article>
      <h2>Teclado</h2>
      <p>49,95 EUR</p>
    </article>
  )
}
```

Explica que:

- El nombre del componente comienza por mayúscula.
- La función devuelve la estructura visual en JSX.
- JSX combina etiquetas similares a HTML y expresiones JavaScript.
- Un componente se puede mostrar varias veces.

No presentes el código como un componente terminado para producción; es un ejemplo para comprender la sintaxis.

## 3. JSX parece HTML, pero tiene reglas propias

Contrasta fragmentos similares a HTML y JSX:

```jsx
<div className="tarjeta">
  <h2>Teclado</h2>
</div>
```

Destaca las diferencias básicas:

- `className` sustituye a `class`.
- Las funciones de React usan mayúscula inicial.
- Cada componente puede devolver un único elemento raíz o un fragmento.
- Las expresiones JavaScript se incluyen entre llaves.

Muestra brevemente una expresión:

```tsx
<p>{producto.precio} EUR</p>
```

Aclara que JSX no sustituye a HTML ni a CSS: describe la estructura que React colocará en el documento.

## 4. Props: datos que recibe un componente

Representa a `Producto` como una pieza configurable:

```tsx
<Producto nombre="Teclado" precio={49.95} />
<Producto nombre="Ratón" precio={24.50} />
```

Explica que las props permiten reutilizar un componente sin duplicar su estructura. Los datos pasan del componente padre al componente hijo en una sola dirección.

Usa una metáfora visual sencilla: el componente es la plantilla y las props son los datos escritos en esa plantilla.

## 5. Tipar props con TypeScript

Presenta una interfaz de props:

```tsx
interface ProductoProps {
  nombre: string
  precio: number
  disponible: boolean
}

export function Producto({
  nombre,
  precio,
  disponible,
}: ProductoProps) {
  return (
    <article>
      <h2>{nombre}</h2>
      <p>{precio} EUR</p>
      {disponible && <button>Comprar</button>}
    </article>
  )
}
```

Explica que TypeScript permite indicar qué datos espera el componente. La comprobación se realiza durante el desarrollo y ayuda a detectar errores antes de ejecutar la aplicación.

No afirmes que los tipos evitan todos los errores ni sustituyen las validaciones de Laravel.

## 6. TypeScript describe los datos

Introduce los tipos básicos necesarios para el mini-proyecto:

```tsx
type Producto = {
  id: number
  nombre: string
  precio: number
  categoria: string
  disponible: boolean
}
```

Contrasta:

- `string`: texto.
- `number`: número.
- `boolean`: verdadero o falso.
- `array`: colección de elementos.
- `null` o `undefined`: ausencia o ausencia de asignación, según el caso.

Explica que el editor puede avisar de propiedades inexistentes o tipos incorrectos antes de abrir la aplicación en el navegador.

## 7. Separar datos y presentación

Muestra un esquema:

**Datos del catálogo → App → ListaProductos → Producto**

Explica que:

- `App` puede preparar y organizar los datos.
- `ListaProductos` puede recorrer la colección.
- `Producto` puede mostrar la información de un elemento.

Los datos se mantienen fuera de la estructura repetida de las tarjetas. Cada componente debe tener una responsabilidad clara y fácil de comprender.

## 8. Mostrar listas con map

Muestra el patrón básico:

```tsx
{productos.map((producto) => (
  <Producto
    key={producto.id}
    nombre={producto.nombre}
    precio={producto.precio}
    disponible={producto.disponible}
  />
))}
```

Explica que `map` convierte cada elemento de un array en un componente. La propiedad `key` identifica de forma estable cada elemento dentro de la lista.

Aclara que no se debe usar el índice como clave si la lista puede cambiar de orden o puede eliminar elementos.

## 9. Tailwind aplica el diseño al componente

Muestra una tarjeta con clases de Tailwind:

```tsx
<article className="rounded-lg border border-slate-200 p-4">
  <h2 className="text-lg font-semibold text-slate-900">
    {nombre}
  </h2>
  <p className="mt-2 text-slate-600">{precio} EUR</p>
</article>
```

Explica que Tailwind ofrece utilidades para espaciado, color, tipografía y disposición. Las utilidades se combinan con React sin mezclar necesariamente JavaScript y reglas CSS dispersas.

Recuerda que Tailwind no garantiza por sí solo diseño adaptable, contraste ni accesibilidad.

## 10. Diseño adaptable y semántica básica

Representa una tarjeta en una columna y en varias columnas según el tamaño de pantalla.

Introduce estas prácticas:

- Usar etiquetas semánticas como `article`, `header`, `main` y `button`.
- Utilizar texto alternativo para imágenes.
- Mantener contrastes legibles.
- Mostrar botones con texto o etiquetas comprensibles.
- Diseñar desde dispositivos pequeños y ampliar después.

Estas pautas se desarrollarán en profundidad en la presentación de accesibilidad.

## 11. Composición de la pantalla del catálogo

Muestra una composición como esta:

```text
App
├── Cabecera
├── Buscador
├── ListaCategorias
└── ListaProductos
    ├── Producto
    ├── Producto
    └── Producto
```

Explica que las pantallas se construyen combinando componentes pequeños. Algunos componentes muestran datos y otros organizan componentes hijos.

Pide que identifiquen qué información necesitaría recibir cada componente y qué responsabilidad tendría.

## 12. Actividad 2: catálogo estático

Presenta la tarea:

**Construir un catálogo de productos con datos locales y componentes reutilizables.**

El resultado mínimo debe incluir:

- Tipo TypeScript para representar un producto.
- Datos locales tipados.
- Componente reutilizable de tarjeta.
- Componente que muestre una lista de productos.
- Diseño adaptable con Tailwind.
- Estado visual para la ausencia de resultados.
- README breve con decisiones técnicas.

El catálogo puede utilizar nombres distintos al eCommerce. El criterio principal será la construcción mediante componentes y tipos claros.

## 13. Comprobación de comprensión

Cierra con tres preguntas:

1. ¿Qué diferencia hay entre un componente y una prop?
2. ¿Qué ventaja aporta definir un tipo para los datos de un producto?
3. ¿Cómo evitaríais repetir el mismo diseño de tarjeta?

Propón como siguiente paso:

**«Continuad el catálogo separando datos, componentes y estilos, y comprobad que el proyecto compila antes de integrar eventos y formularios».**

---

## Notas para el tutor — no incluir en la presentación

Esta presentación prepara la Actividad 2. Evita introducir todavía `useState`, `useEffect`, eventos o peticiones HTTP; esos contenidos se reservarán para las siguientes presentaciones.

Comprueba que el alumnado comprende la relación entre:

- Componente y función.
- Props y datos recibidos.
- Tipo TypeScript y estructura esperada.
- Listas y propiedad `key`.
- JSX y HTML.
- Tailwind y CSS.

### Material de apoyo

- [Guía de instalación del entorno](./instalacion-entorno.md).
- [Planificación de presentaciones y actividades](./planificacion-presentaciones-actividades.md).
- [React: tu primer componente](https://react.dev/learn/your-first-component).
- [React: pasar props](https://react.dev/learn/passing-props-to-a-component).
- [React: renderizar listas](https://react.dev/learn/rendering-lists).
- [TypeScript: tipos básicos](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html).
- [Tailwind CSS: documentación](https://tailwindcss.com/docs).

Este documento contiene los prompts para generar la presentación en Gamma, no la presentación ya generada.
