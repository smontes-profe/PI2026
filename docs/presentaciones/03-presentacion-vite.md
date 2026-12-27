# Presentación: Vite en nuestro proyecto

## Instrucciones generales para Gamma

Genera una presentación breve en español para alumnado de segundo de DAW, curso 2026/2027. Prepara **una diapositiva por cada bloque numerado**, con poco texto, esquemas sencillos y ejemplos relacionados con el proyecto. Utiliza un tono cercano y, cuando te dirijas al alumnado, la segunda persona del plural («vosotros»). Duración orientativa: **10 minutos más preguntas**.

El contexto es una aplicación React con TypeScript y Tailwind CSS separada de una API Laravel con MySQL. Un repositorio Git por equipo contiene `frontend/` y `backend/`. No presentes Vite como framework de interfaz ni como servidor de la API.

## 1. Vite: ¿para qué lo vamos a usar?

Presenta el título **«Vite en nuestro proyecto»** y la idea principal: Vite nos ayuda a **desarrollar y preparar para publicar el frontend**. Anticipa las dos situaciones: ejecutar el frontend en nuestro equipo mientras programamos y generar sus archivos para el despliegue.

## 2. ¿Qué aporta al frontend?

Explica que Vite es una **herramienta de desarrollo y compilación**. Contrasta brevemente los papeles:

- **React:** construye la interfaz con componentes.
- **TypeScript:** añade tipos al código JavaScript.
- **Tailwind CSS:** proporciona utilidades para los estilos.
- **Vite:** sirve el frontend durante el desarrollo y procesa sus archivos para publicarlos.

Representa estas herramientas como piezas complementarias; no sugieras que Vite sustituye a React ni que Laravel necesita Vite para funcionar como API.

## 3. Nuestro proyecto, dos aplicaciones

Muestra el árbol `proyecto-del-equipo/` con `frontend/` para React, TypeScript, Tailwind y su Vite, y `backend/` para Laravel. Añade un esquema:

**Navegador ← servidor de desarrollo de Vite**  
**Navegador → petición HTTP → API Laravel → MySQL**

Aclara que Vite sirve el frontend durante el desarrollo, mientras Laravel atiende las peticiones de la API; el navegador no accede directamente a MySQL. No confundas el servidor de desarrollo de Vite con el servidor de producción.

## 4. Mientras programamos

Indica que, una vez creado el proyecto e instaladas sus dependencias, ejecutaremos en una terminal situada en **`frontend/`**:

```powershell
npm run dev
```

Explica que Vite muestra una dirección local, normalmente `http://localhost:5173`, y que al guardar cambios suele actualizar los módulos afectados mediante **HMR** (*hot module replacement*), sin necesidad de recargar toda la página. La dirección y el puerto pueden variar.

Laravel se arranca por separado desde `backend/`, por ejemplo con `php artisan serve`. Si cliente y API usan distintos orígenes, habrá que configurar su comunicación y CORS o un proxy de desarrollo cuando se implementen las peticiones; Vite no lo resuelve automáticamente.

## 5. Preparar el frontend para publicar

Muestra el comando ejecutado desde **`frontend/`**:

```powershell
npm run build
```

Explica que el script de la plantilla compila y prepara el frontend para producción, generando normalmente los archivos estáticos en `frontend/dist/`. Representa el flujo **código fuente → build → archivos publicables**.

Aclara que generar `dist/` no lo despliega por sí solo: habrá que publicarlo mediante la solución que se decida, prevista con Docker. Laravel y la base de datos se despliegan y configuran por separado. Una futura automatización CI/CD podría ejecutar este paso, pero no está definida todavía.

## 6. ¿Cómo encajan React y Tailwind en Vite?

Explica que la plantilla `react-ts` prepara un frontend React con TypeScript y que los **plugins de Vite** amplían su funcionamiento. En nuestra guía se conserva el plugin de React y se añade `@tailwindcss/vite`; el CSS principal importa Tailwind con `@import "tailwindcss";`.

No presentes estos plugins como aplicaciones independientes ni exijas un archivo `tailwind.config.js`. Para la instalación detallada, remite a la guía del curso en lugar de reproducir todos los pasos en la diapositiva.

## 7. Resumen y comprobación

Recoge tres ideas:

- **Desarrollo:** `npm run dev`, desde `frontend/`.
- **Preparación para producción:** `npm run build`, desde `frontend/`.
- **API y datos:** Laravel y MySQL siguen teniendo su propia responsabilidad.

Cierra con dos preguntas: «¿Qué diferencia hay entre `dev` y `build`?» y «¿Qué aplicación procesa una petición para guardar datos: Vite o Laravel?». Propón como siguiente paso: **«Seguid la guía del curso y comprobad ambos comandos en vuestro frontend»**.

---

## Notas para el tutor — no incluir en la presentación

- La creación del frontend con la plantilla `react-ts`, la instalación de Tailwind y el arranque de Laravel están detallados en la [guía de instalación](./instalacion-entorno.md).
- Las versiones concretas y el procedimiento de despliegue común siguen pendientes de confirmación. El ejemplo se refiere al Vite del frontend independiente, aunque Laravel también puede utilizar Vite en otras arquitecturas.
- La transformación de TypeScript por Vite no sustituye por sí sola la comprobación de tipos. Conviene revisar los scripts de `frontend/package.json` para conocer qué ejecuta exactamente cada comando de la plantilla utilizada.
- Referencias oficiales: [guía de Vite](https://vite.dev/guide/), [despliegue de sitios estáticos con Vite](https://vite.dev/guide/static-deploy) y [Tailwind CSS con Vite](https://tailwindcss.com/docs/installation/using-vite).

Este documento contiene los **prompts para generar la presentación en Gamma**, no la presentación ya generada.
