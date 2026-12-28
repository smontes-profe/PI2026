# Presentación: React, componentes y TypeScript

## Instrucciones generales para Gamma

<!-- Adaptación a tareas: el hilo conductor sustituye al catálogo. -->
Genera una presentación en español para alumnado de segundo de DAW, curso 2026/2027. Usa un tono cercano, claro y realista y dirígete al alumnado en segunda persona del plural («vosotros»).

Prepara **una diapositiva por cada bloque numerado**, con poco texto, títulos claros y apoyos visuales sencillos. La duración orientativa es de 20–25 minutos más preguntas.

Da por conocidos los fundamentos de HTML, CSS y JavaScript. Explica los conceptos nuevos sin reproducir un curso completo de JavaScript moderno. El contexto continuo será el frontend del mini-proyecto: un gestor de tareas con datos locales.

Las imágenes deben representar el código o la interfaz como esquemas didácticos, no como una aplicación completa. No añadas bibliotecas, patrones, herramientas ni requisitos que no estén indicados.

## 1. React construye interfaces por componentes

<!-- Adaptación a tareas: composición de la pantalla y estadísticas. -->
Presenta el título **«React: componentes, props y TypeScript»** y el subtítulo «Proyecto Intermodular · 2.º DAW · 2026/2027».

Explica que React permite construir una interfaz como la composición de piezas reutilizables. Representa una pantalla de tareas formada por:

- Cabecera.
- Estadísticas de tareas totales, completadas y porcentaje.
- Lista de tareas, cada una con su texto y estado.

Indica que trabajaremos con una interfaz estática de datos locales y que la obtención desde Laravel se realizará en actividades posteriores.

## 2. Un componente es una función

<!-- Adaptación a tareas: ejemplo básico del componente Tarea. -->
Muestra un componente sencillo basado en una función de JavaScript:

```tsx
export default function Tarea() {
  return (
    <article>
      <h2>Preparar el entorno</h2>
      <p>Pendiente</p>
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

<!-- Adaptación a tareas: fragmentos JSX con el texto de una tarea. -->
Contrasta fragmentos similares a HTML y JSX:

```jsx
<div className="tarea">
  <h2>Preparar el entorno</h2>
</div>
```

Destaca las diferencias básicas:

- `className` sustituye a `class`.
- Las funciones de React usan mayúscula inicial.
- Cada componente puede devolver un único elemento raíz o un fragmento.
- Las expresiones JavaScript se incluyen entre llaves.

Muestra brevemente una expresión:

```tsx
<p>{tarea.text}</p>
```

Aclara que JSX no sustituye a HTML ni a CSS: describe la estructura que React colocará en el documento.

## 4. Props: datos que recibe un componente

<!-- Adaptación a tareas: props de texto y estado de finalización. -->
Representa a `Tarea` como una pieza configurable:

```tsx
<Tarea texto="Preparar el entorno" completada={true} />
<Tarea texto="Crear componentes" completada={false} />
```

Explica que las props permiten reutilizar un componente sin duplicar su estructura. Los datos pasan del componente padre al componente hijo en una sola dirección.

Usa una metáfora visual sencilla: el componente es la plantilla y las props son los datos escritos en esa plantilla.

## 5. Tipar props con TypeScript

<!-- Adaptación a tareas: tipo y componente para mostrar una tarea. -->
Presenta una interfaz de props:

```tsx
interface TareaProps {
  texto: string
  completada: boolean
}

export function Tarea({ texto, completada }: TareaProps) {
  return (
    <article>
      <h2>{texto}</h2>
      <p>{completada ? 'Completada' : 'Pendiente'}</p>
    </article>
  )
}
```

Explica que TypeScript permite indicar qué datos espera el componente. La comprobación se realiza durante el desarrollo y ayuda a detectar errores antes de ejecutar la aplicación.

No afirmes que los tipos evitan todos los errores ni sustituyen las validaciones de Laravel.

## 6. TypeScript describe los datos

<!-- Adaptación a tareas: tipo Task y ejemplos locales tipados. -->
Introduce los tipos básicos necesarios para el mini-proyecto:

```tsx
type Task = {
  id: number
  text: string
  completed: boolean
}

const tareas: Task[] = [
  { id: 1, text: 'Preparar el entorno', completed: true },
  { id: 2, text: 'Crear componentes', completed: false },
]
```

Contrasta:

- `string`: texto.
- `number`: número.
- `boolean`: verdadero o falso.
- `array`: colección de elementos.
- `null` o `undefined`: ausencia o ausencia de asignación, según el caso.

Explica que el editor puede avisar de propiedades inexistentes o tipos incorrectos antes de abrir la aplicación en el navegador.

## 7. Separar datos y presentación

<!-- Adaptación a tareas: flujo de datos, lista y estadísticas derivadas. -->
Muestra un esquema:

**Datos locales → App → ListaTareas → Tarea** y **App → Estadisticas**

Explica que:

- `App` puede preparar y organizar los datos.
- `ListaTareas` puede recorrer la colección.
- `Tarea` puede mostrar el texto y el estado de un elemento.
- `Estadisticas` puede calcular el total, las completadas y el porcentaje a partir de las tareas recibidas; si no hay tareas, el porcentaje es cero.

Los datos se mantienen fuera de la estructura repetida de las tareas. Cada componente debe tener una responsabilidad clara y fácil de comprender.

## 8. Mostrar listas con map

<!-- Adaptación a tareas: renderizado de la lista con identificadores. -->
Muestra el patrón básico:

```tsx
{tareas.map((tarea) => (
  <Tarea
    key={tarea.id}
    texto={tarea.text}
    completada={tarea.completed}
  />
))}
```

Explica que `map` convierte cada elemento de un array en un componente. La propiedad `key` identifica de forma estable cada elemento dentro de la lista.

Aclara que no se debe usar el índice como clave si la lista puede cambiar de orden o puede eliminar elementos.

## 9. Tailwind aplica el diseño al componente

<!-- Adaptación a tareas: diseño del texto y estado de una tarea. -->
Muestra una tarea con clases de Tailwind; `texto` y `completada` son las props de `Tarea`:

```tsx
<article className="rounded-lg border border-slate-200 p-4">
  <h2 className="text-lg font-semibold text-slate-900">
    {texto}
  </h2>
  <p className="mt-2 text-slate-600">
    {completada ? 'Completada' : 'Pendiente'}
  </p>
</article>
```

Explica que Tailwind ofrece utilidades para espaciado, color, tipografía y disposición. Las utilidades se combinan con React sin mezclar necesariamente JavaScript y reglas CSS dispersas.

Recuerda que Tailwind no garantiza por sí solo diseño adaptable, contraste ni accesibilidad.

## 10. Diseño adaptable y semántica básica

<!-- Adaptación a tareas: diseño adaptable de la lista y las estadísticas. -->
Representa la lista y las estadísticas adaptadas a móvil y escritorio.

Introduce estas prácticas:

- Usar etiquetas semánticas como `article`, `header`, `main` y `button`.
- Utilizar texto alternativo para imágenes si se incluyen.
- Mantener contrastes legibles.
- Mostrar botones con texto o etiquetas comprensibles.
- Diseñar desde dispositivos pequeños y ampliar después.

Estas pautas se desarrollarán en profundidad en la presentación de accesibilidad.

## 11. Composición de la pantalla de tareas

<!-- Adaptación a tareas: árbol de componentes del gestor. -->
Muestra una composición como esta:

```text
App
├── Cabecera
├── Estadisticas
└── ListaTareas
    ├── Tarea
    ├── Tarea
    └── Tarea
```

Explica que las pantallas se construyen combinando componentes pequeños. Algunos componentes muestran datos y otros organizan componentes hijos.

Pide que identifiquen qué información necesitaría recibir cada componente y qué responsabilidad tendría.

## 12. Actividad 2: lista de tareas estática

<!-- Adaptación a tareas: objetivos y alcance estático de la Actividad 2. -->
Presenta la tarea:

**Construir una lista de tareas con datos locales y componentes reutilizables.**

El resultado mínimo debe incluir:

- Tipo TypeScript para representar una tarea con identificador, texto y estado de finalización.
- Datos locales tipados.
- Componente reutilizable para cada tarea y componente de lista.
- Estadísticas de total, completadas y porcentaje, también cuando no hay tareas.
- Estructura visual básica y mensaje para la lista vacía.
- README breve con decisiones técnicas.

No se implementan todavía acciones, formularios funcionales ni persistencia. El criterio principal será la construcción mediante componentes y tipos claros.

## 13. Comprobación de comprensión

<!-- Adaptación a tareas: preguntas y siguiente paso contextualizados. -->
Cierra con tres preguntas:

1. ¿Qué diferencia hay entre un componente y una prop?
2. ¿Qué ventaja aporta definir un tipo para los datos de una tarea?
3. ¿Cómo evitaríais repetir el mismo diseño para cada tarea?

Propón como siguiente paso:

**«Continuad la lista de tareas separando datos, componentes y estilos, y comprobad que el proyecto compila antes de integrar eventos y formularios».**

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

<!-- Enlaces actualizados a la organización actual de documentos. -->
- [Guía de instalación del entorno](./02-instalacion-entorno.md).
- [Planificación de presentaciones y actividades](../planificacion-presentaciones-actividades.md).
- [React: tu primer componente](https://react.dev/learn/your-first-component).
- [React: pasar props](https://react.dev/learn/passing-props-to-a-component).
- [React: renderizar listas](https://react.dev/learn/rendering-lists).
- [TypeScript: tipos básicos](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html).
- [Tailwind CSS: documentación](https://tailwindcss.com/docs).

Este documento contiene los prompts para generar la presentación en Gamma, no la presentación ya generada.
