<!-- Adaptación a tareas: enunciado, pruebas y rúbrica de la lista estática. -->
# Actividad 2: lista de tareas estática con React y TypeScript

## 1. Presentación

Construiréis la primera versión visual del gestor de tareas individual, partiendo del entorno de la Actividad 1. Mostraréis datos locales con React, TypeScript y Tailwind CSS.

La lista será **estática**: todavía no implementaréis acciones, formularios funcionales, estado interactivo ni peticiones HTTP.

## 2. Objetivos

- Definir datos y props con TypeScript.
- Componer una interfaz con componentes reutilizables y `map`.
- Calcular estadísticas a partir de una colección.
- Utilizar HTML semántico y estilos básicos de Tailwind.
- Probar, compilar y documentar el frontend.

## 3. Punto de partida

<!-- Adaptación a tareas: recursos y punto de partida del mini-proyecto. -->
Revisad la [presentación de componentes y TypeScript](../presentaciones/04-presentacion-react-componentes-typescript.md). Trabajad en el mismo repositorio y conservad la configuración de React, TypeScript, Vite y Tailwind de la Actividad 1.

## 4. Tareas obligatorias

### Tarea 1. Datos y tipo

<!-- Adaptación a tareas: modelo y colección local. -->
Definid en TypeScript el tipo de una tarea y cread entre **6 y 12 tareas** de ejemplo en un archivo separado de los componentes:

```tsx
type Task = {
  id: number
  text: string
  completed: boolean
}
```

Utilizad identificadores únicos y estables e incluid tareas pendientes y completadas. Podéis usar otros nombres si mantenéis los mismos datos y tipos. No añadáis todavía categorías ni persistencia.

### Tarea 2. Componentes y estadísticas

<!-- Adaptación a tareas: lista reutilizable y estadísticas derivadas. -->
1. Cread una cabecera y un componente reutilizable para mostrar el texto y el estado de cada tarea mediante props tipadas.
2. Cread una lista que reciba las tareas y utilice `map` y una `key` basada en el identificador, no en la posición.
3. Cread un componente de estadísticas que reciba la colección y calcule el total, el número de completadas y el porcentaje redondeado: `Math.round(completadas / total * 100)`. Con cero tareas, el porcentaje será **0 %**, sin dividir por cero.
4. Organizad los componentes desde `App` y mostrad un mensaje claro cuando la colección esté vacía.
5. Conservad una estructura legible de tipos, datos y componentes; no repitáis manualmente el JSX para cada tarea.

### Tarea 3. Interfaz y comprobación

<!-- Adaptación a tareas: presentación estática y comprobación del frontend. -->
Usad etiquetas semánticas, un título principal y texto que diferencie «pendiente» y «completada», sin depender solo del color. Aplicad estilos básicos de Tailwind y comprobad la legibilidad en móvil y escritorio. No hace falta reproducir exactamente el ejemplo visual; el diseño detallado se trabajará en la Actividad 3.

Desde `frontend/`, ejecutad `npm run build` y corregid los errores de tipos y compilación.

### Tarea 4. Pruebas y documentación

<!-- Adaptación a tareas: evidencias y casos de prueba de las estadísticas. -->
En `docs/actividad2-tareas.md` de vuestro repositorio, explicad la estructura, la importancia del HTML semántico, el papel de props, `map` y `key`, y cómo se obtienen las estadísticas. Explicad cómo se separan React y Tailwind del backend. Registrad la secuencia de trabajo, herramientas necesarias y procedimiento para ejecutar la aplicación; añadid resultado del build, capturas en móvil y escritorio, decisiones e incidencias o indicad que no hubo.

Para cada prueba anotad los datos, el resultado esperado y el observado. Podéis cambiar temporalmente los datos de ejemplo para probar los casos y restaurarlos antes de entregar:

| Prueba | Resultado esperado |
|---|---|
| Cuatro tareas, dos completadas | Total 4, completadas 2 y progreso 50 % |
| Tres tareas, una completada | Progreso 33 % |
| Ninguna tarea | Mensaje de lista vacía y estadísticas 0, 0 y 0 % |
| Tareas pendientes y completadas | Cada texto y estado aparece correctamente |
| Cambiar el texto de un dato local | El componente muestra el nuevo texto tras renderizar |

## 5. Entrega

<!-- Adaptación a tareas: requisitos de entrega de la lista estática. -->
- Partid de la Actividad 1 y trabajad en `features/Actividad2`. Realizad los commits en esa rama y abrid las pull requests a `develop` y `master`, dejándolas abiertas para revisión según la Actividad 1.
- Entregad el enlace al repositorio, código, documentación y capturas. No incluyáis credenciales ni datos personales reales.
- Comprobad que hay entre 6 y 12 tareas con identificadores únicos, componentes y props tipadas, `map` con claves estables, estadísticas correctas, estado vacío y build sin errores.

## 6. Criterios de evaluación

<!-- Adaptación a tareas: criterios vinculados a las evidencias solicitadas. -->
La rúbrica recoge evidencias parciales de [RAS.md](../RAS.md): **DWC RA6 d y h** (elementos y separación de contenido, aspecto y comportamiento), **DWS RA5 b y h** (uso de herramientas y documentación), **DIW RA6 b y c** (estándares y adecuación de la interfaz), **PI RA3 a, b, d y h** (secuencia, recursos y documentación) y **PI RA4 c y e** (incidencias y seguimiento). La actividad no demuestra por sí sola el cumplimiento completo de estos criterios.

## 7. Rúbrica

<!-- Adaptación a tareas: descriptores y pesos para la nueva actividad. -->
Valorad cada fila de **0 a 4** y calculad `nivel / 4 × peso`; la suma máxima es **100 puntos**. Se considera superada con al menos **60 puntos**, conforme al criterio de la actividad original. Los pesos son una propuesta y su aplicación a los módulos corresponde a la programación docente.

| CCEE y peso | 4 — Completo | 3 — Adecuado | 2 — Parcial | 1 — Inicial | 0 — Sin evidencia |
|---|---|---|---|---|---|
| DWC6 d, h · 20 | Tipo y datos separados; componentes, props, `map` y claves correctos y reutilizables | Estructura correcta con una omisión menor | Lista o tipado parcialmente reutilizables | JSX o datos apenas organizados | No presenta componentes propios |
| DWC6 d · 20 | Lista, estados y estadísticas correctos en todos los casos, incluida la lista vacía | Recorrido principal correcto con un fallo menor | Lista funcional con varias estadísticas incorrectas | Muestra datos sin cálculo fiable | No muestra tareas |
| DWS5 b · 10 | Explica y aplica React, TypeScript y Tailwind y la separación del frontend | Uso correcto con explicación breve | Uso o explicación parciales | Uso mínimo | No utiliza las herramientas |
| DIW6 b, c · 15 | Semántica, estados legibles y diseño claro en móvil y escritorio | Interfaz adecuada con un detalle menor | Semántica o legibilidad parcialmente correctas | Interfaz confusa o poco legible | No presenta interfaz utilizable |
| DWS5 h · 15 | Documenta todas las pruebas, resultados observados, capturas y build | Evidencias suficientes con una omisión menor | Faltan varias pruebas o resultados | Evidencias mínimas | No prueba ni documenta |
| PI3 a, b, d, h · 10 | Registra secuencia, recursos y procedimiento reproducible | Registro suficiente con una omisión menor | Secuencia o procedimiento incompletos | Registro mínimo | No documenta el procedimiento |
| PI4 c, e · 10 | Registra decisiones, incidencias o su ausencia y seguimiento verificable | Registro suficiente con una omisión menor | Seguimiento incompleto | Registro mínimo | No aporta seguimiento |
