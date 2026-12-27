# Presentación: Tailwind CSS, layout, responsive y estados

## Instrucciones generales para Gamma

Genera una presentación en español para alumnado de segundo de DAW, curso 2026/2027. Usa un tono cercano, claro y realista y dirígete al alumnado en segunda persona del plural («vosotros»).

Prepara **una diapositiva por cada bloque numerado**, con poco texto, títulos claros y apoyos visuales sencillos. La duración orientativa es de 25–30 minutos más preguntas.

El contexto continuo será el catálogo estático creado en la Actividad 2. La presentación explica cómo mejorar su estructura visual sin introducir todavía estado, formularios, contexto ni comunicación HTTP.

Da por conocidos HTML, CSS y los componentes React. Presenta las clases de Tailwind como utilidades que modifican el CSS generado por el framework.

Esta guía utiliza Tailwind CSS v4 con el plugin de Vite. Presenta la configuración del tema en CSS mediante `@theme`; no uses `tailwind.config.js` salvo para aclarar que no forma parte del enfoque configurado en el curso.

Los ejemplos deben ser esquemas didácticos relacionados con un catálogo de productos. No conviertas las diapositivas en una hoja completa de referencia.

## 1. De una clase CSS a una interfaz

Presenta el título **«Tailwind CSS: layout, responsive y estados»** y el subtítulo «Proyecto Intermodular · 2.º DAW · 2026/2027».

Explica que Tailwind proporciona utilidades de CSS reutilizables. Una clase puede indicar una propiedad o varias propiedades relacionadas:

```tsx
<button className="rounded-lg bg-blue-600 px-4 py-2 text-white">
  Guardar
</button>
```

Muestra que Tailwind no sustituye la comprensión de CSS: el código utiliza conceptos conocidos como caja, espaciado, color, tipografía y estados.

Representa un catálogo formado por cabecera, filtros, tarjetas y pie de página.

## 2. Utility-first: componer en lugar de crear reglas nuevas

Contrasta dos formas conceptuales:

```css
.tarjeta {
  border-radius: 0.5rem;
  padding: 1rem;
}
```

```tsx
<article className="rounded-lg p-4">
  ...
</article>
```

Explica las ventajas didácticas:

- Las utilidades son pequeñas y explícitas.
- El diseño puede verse directamente en JSX.
- Los componentes pueden reutilizar patrones visuales.
- El CSS mantiene una base común en lugar de crear muchas reglas específicas.

Adviértele al alumnado que no deben abusar de clases largas en componentes pequeños sin extraer patrones reutilizables.

## 3. La caja: box-sizing, tamaño y espaciado

Presenta el modelo de caja con un diagrama sencillo.

Explica que Tailwind aplica `box-sizing: border-box` por defecto en su base moderna. Como consecuencia, el ancho declarado incluye el contenido, el relleno y el borde.

Introduce:

- `w-full`, `w-1/2` y `max-w-*`.
- `p-*`, `px-*`, `py-*` y `m-*`.
- `border`, `border-*` y `rounded-*`.

Muestra una tarjeta:

```tsx
<article className="w-full max-w-sm rounded-lg border p-4">
  ...
</article>
```

Aclara que el espaciado y los tamaños están basados en el tema y que sus valores pueden ampliarse o personalizarse.

## 4. Container y anchura del contenido

Explica qué aporta `container`:

- Limita la anchura máxima del contenido.
- Centra el contenedor con `mx-auto`.
- Introduce diferentes máximos según los breakpoints.

Ejemplo:

```tsx
<main className="container mx-auto px-4">
  <section>Catálogo</section>
</main>
```

Compara dos diseños:

- Contenido estirado en todo el ancho.
- Contenido limitado y centrado en escritorio.

Aclara que `container` no crea automáticamente una cuadrícula ni aplica espaciado interno; `mx-auto` y `px-*` mantienen esas responsabilidades.

## 5. Position y display

Organiza cinco conceptos en dos columnas:

**Estructura:**

- `block`, `inline`, `inline-block`.
- `hidden`.
- `flex`.
- `grid`.

**Posicionamiento:**

- `relative`.
- `absolute`.
- `fixed`.
- `sticky`.

Muestra un ejemplo con la cabecera:

```tsx
<header className="sticky top-0 z-10 flex items-center justify-between">
  ...
</header>
```

Explica que cada utilidad resuelve una parte del layout y que `position` no sustituye a `display`.

## 6. Flexbox para distribuir elementos

Representa una fila con elementos alineados:

```tsx
<div className="flex items-center justify-between gap-4">
  <h1>Catálogo</h1>
  <button>Modo oscuro</button>
</div>
```

Explica:

- `flex` activa el contenedor flexible.
- `flex-row` y `flex-col` cambian la dirección.
- `justify-*` distribuye sobre el eje principal.
- `items-*` alinea sobre el eje secundario.
- `gap-*` controla el espacio entre elementos.

Utiliza un esquema visual con tres tarjetas o tres controles alineados.

## 7. Grid para cuadrículas de contenido

Muestra una cuadrícula adaptable:

```tsx
<section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
  {productos.map((producto) => (
    <TarjetaProducto key={producto.id} producto={producto} />
  ))}
</section>
```

Explica que `grid-cols-*` define columnas y `gap-*` separa los elementos. Recalca que una cuadrícula es especialmente adecuada para tarjetas o áreas repetidas.

## 8. Responsive: mobile-first

Presenta el enfoque de Tailwind como **mobile-first**:

- Las clases base se aplican en todos los tamaños.
- `sm:*`, `md:*`, `lg:*` y `xl:*` amplían o modifican el diseño.
- El diseño aumenta progresivamente a medida que crece la pantalla.

Ejemplo:

```tsx
<main className="px-4 md:px-8 lg:px-12">
  ...
</main>
```

Muestra el mismo catálogo en 1, 2 y 3 columnas para móvil, tablet y escritorio. Advierte que un breakpoint no crea por sí solo un diseño adaptable: el tamaño, el contenido y la legibilidad también deben revisarse.

## 9. Dimensiones, overflow y límites visuales

Introduce utilidades relacionadas:

- `w-*`, `h-*`, `min-*` y `max-*`.
- `overflow-hidden`, `overflow-x-auto` y `overflow-y-auto`.
- `truncate`.
- `aspect-*` o relaciones de aspecto.

Muestra una imagen de producto recortada dentro de una tarjeta y una tabla que puede desplazarse horizontalmente.

Explica que `overflow-hidden` puede ocultar contenido de forma permanente; conviene usarlo solo cuando el recorte sea deliberado.

## 10. Hover y estados activos

Presenta las variantes de estado:

```tsx
<button className="rounded-lg bg-blue-600 px-4 py-2 text-white
  hover:bg-blue-700 active:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-50">
  Añadir al carrito
</button>
```

Explica:

- `hover:*` responde al puntero.
- `active:*` responde mientras se activa el control.
- `disabled:*` describe un control no disponible.
- El estado deshabilitado debe mantenerse coherente con la lógica de la aplicación.

Aclara que el hover no debe ser el único indicio de una acción o de información disponible.

## 11. Focus y navegación por teclado

Muestra dos variantes:

```tsx
<input className="border border-slate-300 focus:border-blue-600
  focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600" />
```

Explica:

- `focus:*` se aplica cuando el elemento recibe el foco.
- `focus-visible:*` muestra el indicador principalmente a usuarios de teclado.
- El contorno o el anillo deben ser visibles y tener suficiente contraste.
- No se debe usar `outline-none` sin proporcionar otro indicador visible.

Relaciona esta parte con navegación por teclado y accesibilidad.

## 12. Estados relacionados: group y peer

Introduce variantes que permiten reaccionar a otro elemento del componente:

```tsx
<article className="group rounded-lg border p-4">
  <h2 className="group-hover:text-blue-700">Producto</h2>
</article>
```

Explica que `group-hover:*` aplica un estilo al hijo cuando el grupo recibe hover.

Muestra también el patrón de `peer`:

```tsx
<input className="peer" type="checkbox" />
<span className="peer-checked:text-blue-700">Disponible</span>
```

Limita la explicación a ejemplos básicos; no introduzcas estados que todavía no se implementen en React.

## 13. Estados compuestos y legibilidad

Explica que las variantes pueden combinarse:

```tsx
<button className="rounded-lg px-4 py-2 md:px-6
  hover:bg-blue-700 focus-visible:ring-2">
  Comprar
</button>
```

Indica que las variantes pueden encadenarse para expresar condiciones como:

- Tamaño + hover.
- Tamaño + estado oscuro.
- Focus visible + dispositivo.

Recomienda mantener el orden de las clases consistente y separar componentes cuando una cadena visual deja de ser legible.

## 14. Tema con @theme

Muestra un ejemplo para `frontend/src/index.css`:

```css
@import "tailwindcss";

@theme {
  --color-marca-50: oklch(97% 0.02 250);
  --color-marca-500: oklch(55% 0.18 250);
  --color-marca-700: oklch(42% 0.16 250);

  --font-sans: "Inter", "Segoe UI", sans-serif;
  --spacing-catalogo: 1.25rem;
  --breakpoint-tablet: 48rem;
}
```

Explica que las variables del tema generan utilidades como:

- `bg-marca-500`.
- `text-marca-700`.
- `font-sans`.
- `p-catalogo`.
- `tablet:grid-cols-2`.

Aclara que los nombres deben ser consistentes y que no conviene inventar una variable por cada elemento si ya existe una escala adecuada.

## 15. Tipografía y colores del proyecto

Muestra un catálogo con una identidad visual definida:

- `font-sans` para texto general.
- Escala tipográfica `text-sm`, `text-base`, `text-lg` y `text-2xl`.
- Colores principales para fondo, texto y acciones.
- Colores neutros para bordes y superficies.
- Estados de éxito, error y información solo si existen en el proyecto.

Explica que las variables permiten mantener un lenguaje visual coherente en distintos componentes.

No presentes Tailwind como garantía de diseño accesible: el contraste y la jerarquía deben comprobarse.

## 16. Dark mode

Explica dos posibilidades conceptuales:

- Dark mode controlado por las preferencias del sistema.
- Dark mode activado mediante una clase `dark` gestionada por el proyecto.

En Tailwind v4, para usar explícitamente una clase `dark`, puede añadirse al CSS principal:

```css
@custom-variant dark (&:where(.dark, .dark *));
```

Ejemplo de componente:

```tsx
<article className="bg-white text-slate-900 dark:bg-slate-900 dark:text-slate-100">
  ...
</article>
```

Aclara que React podrá gestionar el cambio de clase en una actividad posterior. En esta etapa se centra el diseño y la implementación visual.

## 17. Probar el modo oscuro y los estados

Propón una comprobación visual:

- Revisad el contraste de fondo y texto.
- Comprobad los botones en hover y focus.
- Verificad que el foco sea visible con Tab.
- Comprobad que `disabled` no parezca activo.
- Activad el modo oscuro y revisad bordes e imágenes.
- Revisad que los estados no dependan solo del color.

Mostrad un checklist junto a imágenes de móvil y escritorio.

## 18. Layout completo del catálogo

Representa la composición final:

```text
App
├── header
├── main.container
│   ├── título y controles
│   └── grid de tarjetas
└── footer
```

Dentro de las tarjetas:

- Contenedor flexible.
- Imagen con relación de aspecto.
- Título.
- Precio.
- Estado disponible/no disponible.
- Acción secundaria o principal.

Explica que el layout se construye primero y los estilos se aplican después como modificaciones de utilidades.

## 19. Actividad 3: mejorar el catálogo

Presenta la tarea:

**Continuad desde la Actividad 2 y aplicad Tailwind para mejorar el catálogo con layout, responsive, estados y tema.**

Entregables mínimos:

- Contenedor centrado y adaptable.
- Cuadrícula de 1, 2 y 3 columnas.
- Variables propias de tema.
- Estados hover, focus-visible y disabled.
- Revisión básica de dark mode.
- Uso de `container`, flexbox y grid.
- Evidencias en móvil y escritorio.
- Registro de decisiones y problemas.

No incorporéis todavía formularios controlados, estado del carrito ni llamadas a Laravel.

## 20. Comprobación de comprensión

Cierra con cuatro preguntas:

1. ¿Qué diferencia hay entre clases base y variantes responsive?
2. ¿Por qué `container` no resuelve por sí solo el layout completo?
3. ¿Qué utilidad permite mostrar un indicador visible al navegar con teclado?
4. ¿Qué variables del tema utilizaríais para mantener una identidad visual consistente?

Propón como siguiente paso:

**«Mejorad el catálogo con utilidades de layout, estados y tema; comprobad el resultado en móvil y escritorio antes de añadir interactividad»**.

---

## Notas para el tutor — no incluir en la presentación

Esta presentación prepara la Actividad 3 y consolida Tailwind después de React y antes de estados y eventos.

### Alcance correcto

- Enseña layout, responsive, states, theme y dark mode.
- Aplica conceptos al catálogo estático.
- No introduce todavía `useState`, formularios controlados ni API.
- No obliga a crear componentes React con JavaScript de modo oscuro en esta etapa.
- No exige `tailwind.config.js`.

### Aspectos a comprobar

- La solución utiliza las variantes responsive de forma mobile-first.
- `container`, `box-sizing`, flex y grid tienen una función clara.
- Los estados de hover, focus y focus-visible son visibles.
- El dark mode mantiene contraste suficiente.
- El tema usa variables propias y nombres coherentes.
- Las imágenes y los controles tienen textos alternativos o etiquetas comprensibles.
- El proyecto compila con `npm run build`.

### Material de apoyo

- [Guía de instalación del entorno](./instalacion-entorno.md).
- [Presentación React, componentes y TypeScript](./presentacion-react-componentes-typescript.md).
- [Planificación de presentaciones y actividades](./planificacion-presentaciones-actividades.md).
- [Tailwind CSS: layout](https://tailwindcss.com/docs).
- [Tailwind CSS: responsive design](https://tailwindcss.com/docs/responsive-design).
- [Tailwind CSS: hover, focus y estados](https://tailwindcss.com/docs/hover-focus-and-other-states).
- [Tailwind CSS: theme variables](https://tailwindcss.com/docs/theme).
- [Tailwind CSS: dark mode](https://tailwindcss.com/docs/dark-mode).

Este documento contiene los prompts para generar la presentación en Gamma, no la presentación ya generada.
