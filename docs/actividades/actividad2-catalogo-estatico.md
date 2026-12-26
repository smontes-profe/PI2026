# Actividad 2: catálogo estático con React y TypeScript

## 1. Presentación de la actividad

Construiréis la primera versión visual del mini-proyecto: un catálogo de productos hecho con React, TypeScript y Tailwind CSS. El catálogo mostrará información almacenada de forma local; todavía no utilizará Laravel ni peticiones HTTP.

La interfaz debe permitir identificar claramente qué elementos componen la pantalla y qué datos recibe cada componente.

Esta actividad es individual y partirá del entorno preparado en la Actividad 1.

## 2. Objetivos

Al finalizar, deberéis ser capaces de:

- Crear componentes React reutilizables.
- Tipar datos y props con TypeScript.
- Mostrar una colección mediante `map`.
- Utilizar claves válidas en las listas.
- Separar datos, estructura visual y estilos.
- Utilizar etiquetas HTML semánticas y atributos accesibles.
- Aplicar Tailwind CSS para crear una interfaz adaptable.
- Comprobar que el frontend se compila sin errores.
- Documentar las decisiones técnicas y las evidencias obtenidas.

## 3. Requisitos previos

Antes de empezar, revisad:

- [Presentación React, componentes y TypeScript]

Trabajaréis dentro de `frontend/` sin modificar todavía la API de Laravel.

## 4. Requisitos funcionales

### 4.1. Datos del catálogo

Crearéis una colección local con entre 6 y 12 productos.

Cada producto debe tener como mínimo:

```tsx
type Producto = {
  id: number
  nombre: string
  descripcion: string
  precio: number
  categoria: string
  disponible: boolean
  imagen: string
}
```

Podéis añadir propiedades si el diseño lo necesita.

Los datos deben estar definidos en un archivo independiente de los componentes, por ejemplo:

```text
frontend/src/
├── data/
│   └── productos.ts
├── components/
│   ├── Cabecera.tsx
│   ├── ListaProductos.tsx
│   └── TarjetaProducto.tsx
├── types/
│   └── Producto.ts
└── App.tsx
```

No es obligatorio mantener exactamente estos nombres. Sí debéis mantener una separación clara entre tipos, datos y componentes.

### 4.2. Componentes

Construiréis como mínimo:

1. **Cabecera:** título del proyecto y navegación básica.
2. **TarjetaProducto:** representa un único producto.
3. **ListaProductos:** recibe la colección y genera las tarjetas.
4. **Pie de página:** contenido básico del sitio.
5. **App:** organiza los componentes principales.

Las tarjetas deben reutilizarse mediante props tipadas. No se permitirá repetir manualmente el mismo bloque JSX para cada producto.

Ejemplo conceptual:

```tsx
interface TarjetaProductoProps {
  producto: Producto
}
```

La lista debe utilizar `map` y una propiedad `key` estable basada en el identificador del producto.

### 4.3. Interfaz

La pantalla debe incluir:

- Título del catálogo.
- Al menos una categoría o colección visible.
- Nombre y descripción de cada producto.
- Precio legible.
- Imagen o representación visual del producto.
- Estado disponible/no disponible.
- Diseño adaptable para móvil, tablet y escritorio.
- Espaciado, color, tipografía y bordes definidos con Tailwind.

Las imágenes pueden ser enlaces a recursos externos o imágenes locales. Si utilizáis imágenes locales, incluidlas dentro de `frontend/src/` o `frontend/public/` según el procedimiento adecuado de Vite.

Cada imagen debe tener un atributo `alt` útil. No basta con un texto vacío o repetir «imagen» sin describir el producto.

### 4.4. Semántica y accesibilidad

Utilizaréis etiquetas HTML semánticas:

- `header` para la cabecera.
- `main` para el contenido principal.
- `article` para cada tarjeta.
- `footer` para el pie.
- `h1` para el título principal.
- `h2` para los nombres de producto.

El texto debe mantener contraste suficiente y el diseño no debe depender únicamente del color. Evitaréis enlaces o controles vacíos.

En esta actividad no se requiere implementar todavía un buscador, filtros ni acciones con botones. Esos comportamientos se trabajarán en la siguiente actividad.

## 5. Tareas obligatorias

### Tarea 1. Preparar la estructura

1. Entrad en `frontend/`.
2. Comprobad que la plantilla inicial está operativa.
3. Borrad solo el contenido de demostración que ya no necesitéis.
4. Conservad la configuración de React, TypeScript, Vite y Tailwind.

### Tarea 2. Definir el modelo

1. Crear un tipo `Producto`.
2. Crear como mínimo 6 productos tipados.
3. Organizar los datos en un archivo separado.
4. Comprobar que los datos tienen un identificador único.

### Tarea 3. Crear los componentes

1. Crear el componente de tarjeta.
2. Tipar sus props.
3. Crear el componente de lista (utilizar `map` para crear las tarjetas).
4. Crear cabecera y pie.
5. Organizar la pantalla desde `App.tsx`.

### Tarea 4. Aplicar el diseño

1. Aplicar Tailwind a la estructura completa.
2. Crear una cuadrícula adaptable.
3. Probar al menos tres tamaños de pantalla:
   - móvil;
   - tablet;
   - escritorio.
4. Ajustar espaciado, tipografía, bordes y colores.

No se exigirá una apariencia idéntica a ningún modelo. Sí se exigirá coherencia visual y legibilidad.

### Tarea 5. Comprobar el código

Desde `frontend/`, ejecutad:

```powershell
npm run build
```

Corregid los errores de tipos y de compilación que aparezcan.

Si el proyecto incluye el script de comprobación de TypeScript, ejecutadlo según el `package.json`.

### Tarea 6. Documentar la actividad

Crearéis `frontend/docs/actividad2-catalogo.md` o `docs/actividad2-catalogo.md` con:

1. Captura del catálogo en resolución móvil (usando devtools).
2. Captura del catálogo en escritorio.
3. Decisiones de diseño y estructura.
4. Problemas encontrados y solución aplicada.
5. Resultado de `npm run build`.


## 6. Entrega

Mismas instrucciones y repo que la actividad anterior: esta vez, la rama será "features/Actividad2"


Antes de entregar, comprobad:

- [ ] Se muestran entre 6 y 12 productos.
- [ ] Los datos están separados de los componentes.
- [ ] `Producto` está definido con TypeScript.
- [ ] Las props de los componentes están tipadas.
- [ ] La lista utiliza `map`.
- [ ] Las tarjetas utilizan una `key` estable.
- [ ] Existe cabecera, contenido principal y pie semánticos.
- [ ] Las imágenes tienen texto alternativo útil.
- [ ] El diseño cambia correctamente en móvil y escritorio.
- [ ] `npm run build` termina sin errores.
- [ ] No se han añadido datos ni credenciales privados.
- [ ] La documentación contiene capturas y decisiones técnicas.

## 7. Criterios de evaluación

Esta actividad evalúa principalmente los siguientes criterios:

| Módulo y RA | CCEE | Evidencia observable |
|---|---|---|
| DWC RA6 | a, b, c, d, e, h | Reconocimiento del modelo de objetos, estructura React/JSX, creación de elementos y separación de contenido, comportamiento y estilo |
| DWS RA5 | b, g, h | Uso de React y Tailwind dentro de la separación frontend/backend, organización orientada a componentes y pruebas documentadas |
| DIW RA6 | b, c, d, f | Uso de estándares semánticos, adaptación al objetivo, navegación y diseño verificable en distintos tamaños |
| PI RA3 | a, b, d, h | Secuenciación del trabajo, recursos, procedimiento y documentación |
| PI RA4 | c, d, e | Registro de incidencias, cambios y evidencias |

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
| DWC6-a | Reconocimiento del modelo de objetos y JSX | Explica JSX, componentes y estructura con lenguaje correcto | Explica la relación entre JSX y documento con precisión suficiente | Explicación parcial | Explicación confusa | No reconoce el modelo | 6 |
| DWC6-b | Objetos, propiedades y métodos utilizados | Identifica claramente props, datos, arrays y `map` | Identifica los elementos principales | Identifica algunos elementos | Identificación incompleta | No identifica los elementos | 6 |
| DWC6-c | Acceso y verificación del documento React/JSX | Presenta estructura lógica y comprobaciones visibles | Estructura correcta y comprobada | Alguna estructura incompleta | Acceso o comprobación mínimos | No verifica la estructura | 8 |
| DWC6-d | Creación y modificación de elementos JSX | Crea componentes y modifica su contenido de forma reutilizable | Crea y modifica elementos correctamente | Creación parcial o repetitiva | Correcciones necesarias sin consolidar | No crea elementos propios | 10 |
| DWC6-e | Asociación de estructura y datos | Relación clara entre datos, props y componentes | Relación correcta y legible | Relación parcial | Relación confusa | No conecta datos y componentes | 8 |
| DWC6-h | Separación de contenido, aspecto y comportamiento | Separa datos, JSX y estilos con responsabilidad clara | Separa correctamente con pequeños detalles mejorables | Separación parcial | Mezcla excesiva o confusa | No separa las facetas | 6 |
| DWS5-b | Uso de React y Tailwind en la arquitectura separada | Explica y aplica correctamente las piezas del frontend | Aplica React y Tailwind con explicación suficiente | Uso parcial o comprensión incompleta | Uso mínimo | No utiliza las herramientas indicadas | 10 |
| DWS5-g | Organización y reutilización de componentes | Componentes cohesionados, tipados y reutilizables | Organización correcta con pequeños excesos | Organización parcial | Código poco reutilizable | No aplica componentes reutilizables | 7 |
| DWS5-h | Prueba y documentación del frontend | Build, pruebas visuales y documentación completas | Build y documentación suficientes | Evidencias incompletas | Prueba mínima | No prueba ni documenta | 5 |
| DIW6-b | Uso de estándares semánticos | HTML/JSX semántico, coherente y accesible | Etiquetas adecuadas en toda la estructura principal | Uso semántico parcial | Etiquetas incorrectas o escasas | No utiliza estándares | 7 |
| DIW6-c | Adecuación al objetivo y al usuario | Diseño claro, coherente y comprensible | Diseño adecuado con pequeños detalles mejorables | Diseño parcialmente adecuado | Diseño confuso | No adapta el interfaz al objetivo | 6 |
| DIW6-d | Navegación y visualización adaptable | Se verifica en móvil, tablet y escritorio | Se verifica en móvil y escritorio | Diseño adaptable parcial | Escasa verificación | No verifica tamaños | 4 |
| DIW6-f | Verificación en distintos navegadores o tecnologías | Prueba al menos dos navegadores o tecnologías y registra el resultado | Prueba dos tecnologías o navegadores con breve evidencia | Prueba un entorno adicional | Prueba mínima sin registro | No verifica | 3 |
| PI3-a | Secuencia de trabajo | Pasos secuenciados y dependencias identificadas | Secuencia clara | Secuencia incompleta | Pasos desordenados | No planifica | 2 |
| PI3-b | Recursos y herramientas | Recursos y versiones registradas | Recursos principales registrados | Recursos incompletos | Recursos confusos | No identifica recursos | 2 |
| PI3-d | Procedimiento de ejecución | Procedimiento claro y reproducible | Procedimiento suficiente | Procedimiento incompleto | Procedimiento difícil de seguir | No documenta | 2 |
| PI3-h | Documentación técnica | Evidencias completas, claras y organizadas | Documentación suficiente | Documentación incompleta | Documentación mínima | No documenta | 2 |
| PI4-c | Incidencias | Problema, causa, solución y resultado registrados | Incidencias principales registradas | Registro parcial | Sin análisis suficiente | No registra | 2 |
| PI4-d | Cambios técnicos | Cambios relevantes registrados y razonados | Cambios principales registrados | Cambios parciales | Cambios sin justificar | No registra cambios | 2 |
| PI4-e | Evidencias de seguimiento | Capturas, build y decisiones verificables | Evidencias suficientes | Evidencias incompletas | Evidencias aisladas | No aporta evidencias | 2 |

### Conversión a nota

1. Cada fila se puntúa entre 0 y 4 según el nivel alcanzado.
2. La puntuación de cada fila se calcula como `nivel alcanzado / 4 × peso`.
3. La puntuación máxima es 100.
4. Se considera superada la actividad con al menos 60 puntos.

Los criterios obligatorios son:

- Definir y utilizar el tipo `Producto`.
- Crear al menos 6 productos locales.
- Utilizar componentes y props tipadas.
- Mostrar la colección mediante `map` con claves válidas.
- Mantener una estructura semántica.
- Aplicar Tailwind y diseño adaptable.
- Ejecutar `npm run build` sin errores.
- Entregar evidencias y documentación.
