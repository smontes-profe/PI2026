# Actividad 3: mejorar el catálogo con Tailwind CSS

## 1. Presentación de la actividad

Continuaréis desde el catálogo estático desarrollado en la Actividad 2. El objetivo será mejorar su diseño y su comportamiento visual con Tailwind CSS, sin introducir todavía estado de React, formularios controlados, llamadas HTTP ni conexión con Laravel.

Trabajaréis únicamente en `frontend/` y mantendréis los componentes, tipos y datos locales creados anteriormente.

Esta actividad es individual.

## 2. Objetivos

Al finalizar, deberéis ser capaces de:

- Definir un tema propio en CSS para el proyecto.
- Aplicar `container`, `box-sizing`, dimensiones y espaciado.
- Construir layouts con position, display, Flexbox y Grid.
- Crear diseños responsive mediante el enfoque mobile-first.
- Utilizar estados `hover`, `focus`, `focus-visible`, `active` y `disabled`.
- Definir variantes dark mode coherentes con el tema.
- Mantener contraste, jerarquía visual y semántica accesible.
- Comprobar el catálogo en distintos tamaños y navegadores.
- Documentar las decisiones visuales y las incidencias encontradas.

## 3. Requisitos previos

Antes de empezar, revisad:

- [Presentación de Tailwind CSS]
- [Actividad 2: catálogo estático]

El proyecto debe seguir siendo React con TypeScript y Tailwind CSS mediante Vite.

No utilizaréis `tailwind.config.js`; el tema se configurará en el archivo CSS principal mediante `@theme`.

## 4. Requisitos funcionales

### 4.1. Tema del proyecto

En `frontend/src/index.css` o en la hoja CSS principal, añadiréis:

```css
@import "tailwindcss";

@theme {
  --color-marca-500: oklch(55% 0.18 250);
  --color-marca-700: oklch(42% 0.16 250);

  --font-sans: "Segoe UI", sans-serif;
  --spacing-catalogo: 1.25rem;
  --breakpoint-tablet: 48rem;
}
```

Podéis adaptar los nombres y valores a la identidad visual de vuestro proyecto.

Definiréis como mínimo:

- Dos colores propios para acciones o identidad visual.
- Un color neutro propio o una escala neutra coherente.
- Una familia tipográfica.
- Un espaciado propio.
- Un breakpoint propio o un uso claro de los breakpoints de Tailwind.

Utilizaréis esas variables en los componentes, no solo como ejemplos sin aplicar.

Ejemplo:

```tsx
<header className="border-b border-slate-200 dark:border-slate-800">
  ...
</header>
```

### 4.2. Layout y modelo de caja

Mejoraréis la estructura principal mediante:

- `container` y `mx-auto`.
- `box-sizing`.
- `width`, `height`, `min-*` y `max-*`.
- `position`, `display`, `overflow` y `z-index`.
- Espaciado con `p-*`, `px-*`, `py-*`, `m-*` y `gap-*`.

La cabecera debe mantenerse organizada mediante Flexbox:

```tsx
<header className="sticky top-0 z-20 flex items-center justify-between px-4 py-3">
  ...
</header>
```

No es obligatorio utilizar un encabezado fijo, pero si lo utilizáis deberéis comprobar que no tapa contenido ni el foco de teclado.

### 4.3. Flexbox y Grid

Utilizaréis Flexbox para al menos una zona de distribución, por ejemplo:

- Cabecera.
- Contenido de una tarjeta.
- Agrupación de título y acciones.

Utilizaréis Grid para mostrar el catálogo:

```tsx
<section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
  ...
</section>
```

El número de columnas debe cambiar según el tamaño de pantalla.

### 4.4. Diseño responsive

La aplicación debe mostrar una disposición coherente en:

- móvil: 1 columna;
- tablet: 2 columnas;
- escritorio: 3 columnas o más;
- ampliación de tamaños sin desbordamientos horizontales.

Aplicaréis clases base y variantes `sm:*`, `md:*`, `lg:*` o `xl:*`.

El diseño será mobile-first: las clases base describirán la disposición más pequeña y las variantes ampliarán el diseño.

### 4.5. Estados interactivos

Aunque todavía no exista un carrito funcional, aplicaréis estados visuales a los elementos de interfaz que puedan interactuar.

Utilizaréis como mínimo:

- `hover`.
- `active`.
- `focus-visible`.
- `disabled`.

Ejemplo conceptual:

```tsx
<button
  type="button"
  className="rounded-lg bg-marca-500 px-4 py-2 text-white
    hover:bg-marca-700 active:scale-[0.98]
    focus-visible:outline-2 focus-visible:outline-offset-2
    disabled:cursor-not-allowed disabled:opacity-50"
  disabled={!disponible}
>
  Añadir al carrito
</button>
```

El estado `disabled` debe corresponder a un producto no disponible o a una situación visual justificada. No lo aplicaréis a botones que deban seguir siendo operativos.

El indicador de foco debe ser visible y mantener contraste suficiente.

Podéis utilizar `group-hover`, `peer-*` o `group-focus` como mejora, pero no sustituyen los estados obligatorios.

### 4.6. Dark mode

Definiréis una variante dark explícita en el CSS principal:

```css
@custom-variant dark (&:where(.dark, .dark *));
```

En esta actividad comprobaréis el modo oscuro mediante las herramientas de desarrollo o cambiando temporalmente una clase `dark` en el elemento raíz.

Aplicaréis clases `dark:*` a como mínimo:

- Fondo general.
- Texto principal.
- Tarjetas.
- Bordes.
- Botones o enlaces principales.

Ejemplo:

```tsx
<article className="rounded-lg border border-slate-200 bg-white p-4
  dark:border-slate-700 dark:bg-slate-900">
  ...
</article>
```

No es obligatorio crear todavía el interruptor funcional de modo oscuro. Sí debéis dejar preparado el diseño y el cambio de la clase `dark`.

### 4.7. Semántica y accesibilidad

Mantendréis la semántica creada en la Actividad 2:

- `header`, `main`, `section`, `article` y `footer`.
- `h1` para el título principal.
- `h2` para nombres de producto.
- `alt` útil en las imágenes.
- Texto comprensible en los controles.

El diseño no debe depender solo del color para indicar:

- disponibilidad;
- estado de foco;
- interacción activa;
- error o aviso;
- cambios visuales del modo oscuro.

Comprobad como mínimo:

- Navegación con Tab.
- Contraste de texto y controles.
- Visualización con zoom del navegador.
- Diseño sin desbordamiento horizontal.

## 5. Tareas obligatorias

### Tarea 1. Personalizar el tema

1. Configurar `@theme` en la hoja CSS principal.
2. Crear variables propias para colores, tipografía, espaciado o breakpoints.
3. Utilizar las variables en varios componentes.
4. Mantener una escala visual coherente.

### Tarea 2. Reorganizar el layout

1. Aplicar `container` y `mx-auto` al contenido principal.
2. Utilizar Flexbox en cabecera o controles.
3. Utilizar Grid en el listado de productos.
4. Aplicar `position`, `sticky`, `fixed` o `relative` solo si tiene sentido en el diseño.
5. Revisar `box-sizing`, tamaños máximos y desbordamiento.

### Tarea 3. Aplicar responsive

1. Comprobad el diseño en móvil.
2. Comprobad el diseño en tablet.
3. Comprobad el diseño en escritorio.
4. Utilizar al menos dos breakpoints distintos.
5. Registrar las clases responsive utilizadas.

### Tarea 4. Implementar estados

1. Aplicar `hover` a elementos interactivos.
2. Aplicar `active` a botones.
3. Aplicar `focus-visible` a enlaces y controles.
4. Aplicar `disabled` a un estado que corresponda a un producto no disponible.
5. Comprobar que el foco sea visible.

### Tarea 5. Preparar dark mode

1. Añadir la variante dark.
2. Aplicar `dark:*` al fondo, tarjetas y texto principales.
3. Comprobar contraste en claro y oscuro.
4. Simular el cambio de tema sin implementar todavía el interruptor funcional.

### Tarea 6. Comprobar y documentar

Desde `frontend/`, ejecutad:

```powershell
npm run build
```

Crearéis `docs/actividad3-tailwind.md` con:

- Captura del catálogo en móvil.
- Captura del catálogo en tablet.
- Captura del catálogo en escritorio.
- Captura del modo oscuro.
- Captura del estado de foco visible.
- Fragmento del tema definido en `@theme`.
- Clases responsive utilizadas.
- Breve explicación de las decisiones de layout.
- Problemas encontrados y solución aplicada.
- Resultado de `npm run build`.

## 6. Entrega

La entrega se realizará en el repositorio del proyecto:

- Rama de trabajo: `features/Actividad3`.
- Commits identificables y asociados a la actividad.
- Pull request hacia `develop` y `master`, sin cerrar la rama.
- Código actualizado en `frontend/`.
- Tema propio configurado.
- Evidencias responsive y de dark mode.
- Documento `docs/actividad3-tailwind.md`.

Antes de entregar, comprobad:

- [ ] Se continúa desde el catálogo de la Actividad 2.
- [ ] El tema define variables propias y las utiliza.
- [ ] Se usa `container` con espaciado lateral.
- [ ] Se usa Flexbox y Grid.
- [ ] Se usan al menos dos breakpoints responsive.
- [ ] Las tarjetas cambian de 1 a 2 y 3 columnas.
- [ ] Se aplican estados hover, active y disabled.
- [ ] El foco visible es perceptible.
- [ ] El modo oscuro mantiene contraste.
- [ ] No hay desbordamiento horizontal.
- [ ] `npm run build` termina sin errores.
- [ ] La documentación incluye evidencias y decisiones.

## 7. Criterios de evaluación

Esta actividad evalúa principalmente los siguientes criterios:

| Módulo y RA | CCEE | Evidencia observable |
|---|---|---|
| DWC RA6 | c, d, h | Modificación y composición de elementos React/JSX con estilos independientes |
| DWS RA5 | b, e, h | Uso de Tailwind y configuración del frontend separada de Laravel |
| DIW RA5 | a, b, d, e, f, g | Necesidad y análisis de accesibilidad, prueba de niveles y visualización |
| DIW RA6 | b, c, d, f | Estándares, adaptación del interfaz, navegación adaptable y pruebas |
| PI RA3 | a, b, d, h | Secuencia del trabajo, recursos, procedimiento y documentación |
| PI RA4 | c, d, e | Incidencias, cambios y documentación de seguimiento |

Los criterios completos están definidos en [docs/RAS.md](../RAS.md).

## 8. Rúbrica

La nota se calculará sobre 100 puntos. Los niveles tienen este significado:

- **4. Sobresaliente:** cumplimiento completo, reproducible y bien documentado.
- **3. Avanzado:** cumplimiento completo, con errores menores o documentación suficiente.
- **2. Básico:** requisito cumplido parcialmente o con incidencias resueltas parcialmente.
- **1. Inicial:** existe algún intento, pero el resultado no es reproducible o presenta fallos importantes.
- **0. No realizado:** no existe evidencia o la entrega contiene datos incorrectos.

| CCEE evaluado | Evidencia esperada | 4 puntos | 3 puntos | 2 puntos | 1 punto | 0 puntos | Peso |
|---|---|---|---:|---:|---:|---:|---:|
| DWC6-c | Verificación del documento y estructura JSX | Modifica y verifica una estructura clara con evidencias | Modifica y verifica correctamente la estructura | Verificación parcial | Modificaciones mínimas o confusas | No verifica la estructura | 6 |
| DWC6-d | Creación y modificación de elementos visuales | Crea elementos coherentes y reutiliza patrones visuales | Crea y modifica elementos correctamente | Modificaciones parciales | Corrección mínima | No crea elementos propios | 6 |
| DWC6-h | Separación de contenido, aspecto y comportamiento | Mantiene separación clara entre datos, JSX y estilos | Mantiene una separación correcta con detalles menores | Separación parcial | Mezcla excesiva | No separa las facetas | 4 |
| DWS5-b | Uso de Tailwind en la separación frontend/backend | Explica y aplica correctamente layout, tema y estados | Aplica las herramientas con explicación suficiente | Uso parcial | Uso mínimo | No utiliza Tailwind | 8 |
| DWS5-e | Configuración y variables del proyecto | `@theme`, variables y estilos configurados y reproducibles | Configuración funcional y explicada | Configuración incompleta | Configuración confusa | No configura el tema | 8 |
| DWS5-h | Prueba y documentación del diseño | Build, evidencias visuales y incidencias completas | Evidencias y comprobación suficientes | Evidencias incompletas | Prueba mínima | No prueba ni documenta | 4 |
| DIW5-a | Reconocimiento de la necesidad de diseño accesible | Explica y aplica contraste, foco y semántica | Reconoce y aplica los aspectos principales | Aplicación parcial | Reconocimiento mínimo | No considera accesibilidad | 6 |
| DIW5-b | Análisis de la interfaz | Analiza claro, oscuro, tamaños y estados con evidencia | Analiza varios estados y tamaños | Análisis incompleto | Análisis superficial | No analiza la interfaz | 6 |
| DIW5-d | Puntos de verificación y errores visuales | Identifica errores y aplica soluciones documentadas | Identifica y corrige los principales | Identifica algunos errores | Identificación mínima | No analiza errores | 4 |
| DIW5-e | Nivel deseado de conformidad | Implementa accesibilidad básica con coherencia | Implementa la mayoría de los requisitos | Implementación parcial | Implementación mínima | No alcanza comprobaciones básicas | 6 |
| DIW5-f | Verificación con pruebas externas o herramientas | Utiliza al menos una herramienta y registra su resultado | Realiza una prueba con breve registro | Prueba incompleta | Prueba mínima sin análisis | No realiza pruebas | 5 |
| DIW5-g | Visualización en navegadores o tecnologías | Prueba al menos dos navegadores y registra diferencias | Prueba dos entornos o tamaños | Prueba parcial | Prueba mínima | No verifica | 5 |
| DIW6-b | Uso de estándares | HTML semántico y estilos con patrones claros | Utiliza estándares en la estructura principal | Uso parcial | Uso incorrecto o mínimo | No utiliza estándares | 5 |
| DIW6-c | Adecuación al objetivo y usuario | Diseño claro, coherente y adaptable | Diseño adecuado con detalles menores | Adecuación parcial | Diseño confuso | No adapta el interfaz | 5 |
| DIW6-d | Navegación mediante periféricos | Comprueba Tab, foco y tamaños sin bloquear navegación | Comprueba teclado y un periférico adicional | Comprobación parcial | Comprobación mínima | No verifica navegación | 5 |
| DIW6-f | Verificación en distintos navegadores o tecnologías | Prueba responsive y navegadores con evidencias comparables | Prueba varios tamaños o navegadores | Prueba incompleta | Prueba mínima | No verifica | 3 |
| PI3-a | Secuencia de trabajo | Pasos secuenciados y dependencias registradas | Secuencia clara | Secuencia incompleta | Pasos desordenados | No planifica | 2 |
| PI3-b | Recursos y herramientas | Recursos, versiones y servicios registrados | Recursos principales registrados | Recursos incompletos | Recursos confusos | No identifica recursos | 2 |
| PI3-d | Procedimiento de ejecución | Pasos claros y reproducibles | Procedimiento suficiente | Procedimiento incompleto | Procedimiento difícil de seguir | No documenta | 2 |
| PI3-h | Documentación técnica | Evidencias completas, ordenadas y sin secretos | Documentación suficiente | Evidencias incompletas | Documentación mínima | No documenta | 2 |
| PI4-c | Registro de incidencias | Problema, causa, solución y resultado registrados | Incidencias principales registradas | Registro parcial | Sin análisis suficiente | No registra | 2 |
| PI4-d | Gestión de cambios | Cambios visuales registrados y justificados | Cambios principales registrados | Cambios parciales | Cambios sin justificar | No registra cambios | 2 |
| PI4-e | Evidencias de seguimiento | Capturas, build y decisiones verificables | Evidencias suficientes | Evidencias incompletas | Evidencias aisladas | No aporta evidencias | 2 |

### Conversión a nota

1. Cada fila se puntúa entre 0 y 4 según el nivel alcanzado.
2. La puntuación de cada fila se calcula como `nivel alcanzado / 4 × peso`.
3. La puntuación máxima es 100.
4. Se considera superada la actividad con al menos 60 puntos.

Los criterios obligatorios son:

- Continuar desde el catálogo de la Actividad 2.
- Configurar y aplicar el tema con `@theme`.
- Utilizar `container`, Flexbox y Grid.
- Aplicar responsive en al menos dos breakpoints.
- Aplicar hover, active, focus-visible y disabled.
- Comprobar dark mode y contraste.
- Mantener semántica y accesibilidad básica.
- Ejecutar `npm run build` sin errores.
- Entregar evidencias y documentación.
