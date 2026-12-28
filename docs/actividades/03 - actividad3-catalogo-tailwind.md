<!-- Adaptación a tareas: enunciado, pruebas y rúbrica del diseño visual. -->
# Actividad 3: diseño de la lista de tareas con Tailwind CSS

## 1. Presentación y objetivos

Continuaréis la lista estática de la Actividad 2 y mejoraréis su diseño con Tailwind CSS v4 y Vite. Conservaréis tareas, componentes y estadísticas. Trabajaréis de forma individual en `frontend/`, sin estado interactivo, formularios funcionales ni llamadas HTTP.

Practicaréis tema, modelo de caja, layout, responsive, estados visuales, dark mode y comprobaciones básicas de accesibilidad.

## 2. Punto de partida

<!-- Adaptación a tareas: recursos de la nueva secuencia. -->
Revisad la [presentación de Tailwind](../presentaciones/05-presentacion-tailwind-layout-responsive-estados.md) y vuestra [Actividad 2](./02%20-%20actividad2-catalogo-estatico.md). La configuración del tema se hará mediante `@theme` en CSS, sin exigir `tailwind.config.js`.

## 3. Tareas obligatorias

### Tarea 1. Tema y caja

<!-- Adaptación a tareas: tema aplicado a la interfaz de la lista. -->
1. Definid en el CSS principal mediante `@theme` al menos dos colores propios, una familia tipográfica y un espaciado propio. Aplicad las variables en componentes; podéis usar colores neutros de Tailwind.
2. Explicad el efecto de `box-sizing: border-box` y revisad tamaños, bordes y espaciado.
3. Usad `container`, `mx-auto` y espaciado lateral para el contenido principal.

### Tarea 2. Layout y responsive

<!-- Adaptación a tareas: distribución de tareas y estadísticas. -->
1. Usad Flexbox en una zona, por ejemplo la cabecera o cada tarea, y Grid para distribuir las estadísticas.
2. Aplicad al menos dos breakpoints con enfoque mobile-first. Distribuid estadísticas y lista de forma legible en móvil, tablet y escritorio, sin desbordamiento horizontal.
3. Utilizad posición, dimensiones y `overflow` cuando sean adecuados; si recortáis un texto, garantizad que pueda consultarse completo. Evitad que una cabecera fija oculte contenido o foco.

### Tarea 3. Estados y dark mode

<!-- Adaptación a tareas: controles visuales sin acciones funcionales. -->
1. Preparad controles visuales con nombres accesibles para las futuras acciones de añadir, completar y eliminar; no implementéis aún sus acciones ni presentéis los controles como funcionales.
2. Aplicad `hover`, `active`, `focus`, `focus-visible` y `disabled`. Para comprobar `disabled`, usad una variante de demostración claramente identificada; no deshabilitéis controles que deban funcionar en la actividad siguiente.
3. Mantened foco visible para teclado y no comuniquéis el estado de finalización solo mediante color.
4. Configurad la variante `dark` de Tailwind v4 y aplicadla a fondo, texto, superficies, bordes y controles. Probad ambos modos mediante la clase `dark` en el elemento raíz. No necesitáis un interruptor funcional.

### Tarea 4. Pruebas y documentación

<!-- Adaptación a tareas: comprobaciones visuales de tareas y estadísticas. -->
Ejecutad `npm run build` desde `frontend/`. En `docs/actividad3-tailwind.md`, registrad la secuencia de trabajo, las herramientas necesarias y el procedimiento para ejecutar la aplicación. Añadid decisiones de tema y layout, variables y clases utilizadas, capturas de móvil, tablet, escritorio, modo oscuro y foco, resultado del build e incidencias o ausencia de ellas.

| Prueba | Resultado esperado |
|---|---|
| Móvil, tablet y escritorio | Lista y estadísticas legibles y sin desbordamiento horizontal |
| Modificar la clase `dark` del elemento raíz | Se aprecian ambos temas, con texto y controles legibles |
| Tabular por los controles de demostración | El foco es visible y no queda oculto |
| Hover y active en un control habilitado | Se perciben los cambios visuales |
| Control de demostración deshabilitado | Tiene atributo `disabled` y apariencia diferenciada |
| Revisar una tarea completada y otra pendiente | El estado se distingue también mediante texto |
| Abrir la interfaz en dos navegadores | Registrad versiones, visualización y posibles diferencias |

Registrad resultado esperado y observado, tamaños usados y comprobación con teclado y puntero. Los controles de demostración no deben ejecutar acciones de tareas en esta actividad.

## 4. Entrega

<!-- Adaptación a tareas: entrega sobre el estado de la lista de la Actividad 2. -->
Partid del estado final de la Actividad 2; si no está integrado en `develop`, cread `features/Actividad3` desde su commit final. Realizad allí los commits y abrid las pull requests a `develop` y `master`, dejándolas abiertas para revisión según la Actividad 1. Indicad si contienen commits anteriores.

Entregad código, enlace al repositorio y `docs/actividad3-tailwind.md` con capturas y pruebas. Verificad tema aplicado, Flexbox, Grid, dos breakpoints, estados, ambos modos y build correcto.

## 5. Criterios de evaluación

<!-- Adaptación a tareas: evidencias observables y alcance de accesibilidad. -->
La rúbrica aporta evidencias parciales de [RAS.md](../RAS.md): **DWC RA6 d y h**, **DWS RA5 e y h**, **DIW RA5 a, b y g**, **DIW RA6 b, c y d**, **PI RA3 a, b, d y h** y **PI RA4 c y e**. Las comprobaciones básicas no acreditan por sí solas un nivel completo de conformidad de accesibilidad.

## 6. Rúbrica

<!-- Adaptación a tareas: descriptores y pesos para el diseño del gestor. -->
Valorad cada fila de **0 a 4** y calculad `nivel / 4 × peso`; la suma máxima es **100 puntos**. Se considera superada con al menos **60 puntos**, conforme al criterio de la actividad original. Los pesos son una propuesta y su aplicación a los módulos corresponde a la programación docente.

| CCEE y peso | 4 — Completo | 3 — Adecuado | 2 — Parcial | 1 — Inicial | 0 — Sin evidencia |
|---|---|---|---|---|---|
| DWS5 e · 15 | Tema configurado, aplicado y explicado con colores, tipografía y espaciado | Tema funcional con una omisión menor | Tema parcialmente aplicado | Configuración mínima | No configura el tema |
| DWC6 d, h · 15 | Layout reutilizable con container, caja, Flexbox, Grid y dos breakpoints | Layout correcto con un detalle menor | Faltan técnicas o adaptación | Layout apenas adaptado | No modifica la interfaz |
| DIW6 c · 15 | Lista y estadísticas legibles en los tres tamaños, sin desbordamiento | Diseño correcto con un detalle menor | Algún tamaño presenta problemas | Diseño difícil de usar | No adapta el diseño |
| DIW5 a, b y DIW6 b · 15 | Estados claros sin depender solo del color; semántica y ambos temas legibles | Comprobaciones correctas con una omisión menor | Algunos estados o temas son deficientes | Accesibilidad mínima | No considera accesibilidad |
| DIW6 d · 10 | Comprueba teclado y puntero, foco y estados solicitados | Ambas comprobaciones con un detalle menor | Solo comprueba un periférico o faltan estados | Comprobación mínima | No comprueba controles |
| DWS5 h y DIW5 g · 10 | Documenta tamaños, dos navegadores, pruebas visuales, capturas y build | Evidencias suficientes con una omisión menor | Faltan varias evidencias | Prueba mínima | No prueba ni documenta |
| PI3 a, b, d, h · 10 | Registra secuencia, recursos y procedimiento reproducible | Registro suficiente con una omisión menor | Secuencia o procedimiento incompletos | Registro mínimo | No documenta el procedimiento |
| PI4 c, e · 10 | Registra decisiones, incidencias o su ausencia y seguimiento verificable | Registro suficiente con una omisión menor | Seguimiento incompleto | Registro mínimo | No aporta seguimiento |
