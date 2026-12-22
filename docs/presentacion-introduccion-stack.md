# Presentación: introducción a Laravel, React y Tailwind CSS

## Instrucciones generales para Gamma

Genera una presentación en español para alumnado de segundo de DAW, curso 2026/2027. Usa un tono cercano, claro y realista; cuando te dirijas al alumnado, utiliza la segunda persona del plural («vosotros»). Da por conocidos los fundamentos de HTML, CSS, JavaScript, PHP y bases de datos, pero explica los términos nuevos.

Prepara **una diapositiva por cada bloque numerado**, con poco texto, títulos claros y apoyos visuales sencillos. No añadas plazos, requisitos de evaluación ni herramientas que no estén indicados. Muestra los ejemplos como ilustraciones, no como una aplicación completa. La duración orientativa es de 25–30 minutos más preguntas.

## 1. Nuestro proyecto: de la idea a la aplicación web

Presenta el título **«Introducción a Laravel, React y Tailwind CSS»** y el subtítulo «Proyecto Intermodular · 2.º DAW · 2026/2027». Explica que cada equipo de 3–4 personas desarrollará una idea propia con una base tecnológica común. Representa visualmente el recorrido idea → aplicación web → despliegue.

## 2. De los fundamentos a las herramientas

Compara lo que ya conocen —PHP, JavaScript, HTML, CSS y SQL— con el uso de frameworks y librerías para organizar y reutilizar soluciones. Insiste en que estas herramientas **no sustituyen los fundamentos**: permiten aplicarlos en proyectos mayores.

Incluye un mensaje equilibrado: Laravel, React y Tailwind ayudan con tareas habituales, pero no garantizan por sí solos seguridad, accesibilidad ni calidad. Estas siguen siendo responsabilidad del equipo.

## 3. ¿Cómo encajan las piezas?

Representa este flujo con flechas claras:

**Persona usuaria → navegador: React + TypeScript + Tailwind → petición HTTP → API Laravel → MySQL.**

Añade el camino de vuelta: MySQL devuelve datos a Laravel; Laravel responde habitualmente en JSON; React actualiza la interfaz. Aclara que el navegador no accede directamente a MySQL. Identifica Vite como herramienta de desarrollo y compilación del frontend, no como backend.

## 4. Laravel: el servidor y la API

Define Laravel como un **framework PHP** para desarrollar aplicaciones web. En este proyecto actuará principalmente como backend de una API.

Explica con una frase cada concepto:

- **Rutas:** reciben y dirigen peticiones.
- **Controladores y lógica de negocio:** coordinan qué debe hacer la aplicación.
- **Validación y autorización:** comprueban los datos y los permisos.
- **Eloquent y migraciones:** facilitan el trabajo con los datos y los cambios de estructura de la base de datos.

Aclara que Laravel puede trabajar con el patrón MVC y generar vistas, pero aquí la interfaz principal será una aplicación React separada. No afirmes que la autenticación o las validaciones están listas automáticamente.

## 5. React: una interfaz hecha de componentes

Define React como una **librería de JavaScript para construir interfaces de usuario**. Representa una pantalla formada por cabecera, buscador, lista y tarjetas reutilizables.

Introduce de forma sencilla:

- **Componentes:** piezas que combinan estructura y comportamiento.
- **Props:** datos que recibe un componente.
- **Estado y eventos:** información que cambia y acciones de la persona usuaria.
- **Enfoque declarativo:** describimos la interfaz a partir de los datos y React actualiza lo necesario.

## 6. TypeScript: JavaScript con tipos

Explica que TypeScript añade tipos a JavaScript para detectar muchos errores durante el desarrollo y facilitar la comprensión del código en equipo. Nuestro frontend utilizará React con TypeScript.

Incluye un ejemplo conceptual: una tarea tiene un `titulo` de tipo texto y un campo `completada` de tipo booleano. Aclara que los tipos no sustituyen la validación de datos recibidos desde la API ni la validación en el servidor.

## 7. Tailwind CSS: diseñar con utilidades

Presenta Tailwind como un **framework CSS de utilidades**: clases pequeñas que se combinan para definir espaciado, color, tipografía y diseño adaptable. Muestra, sin desarrollarlo extensamente, un botón JSX como este:

```tsx
<button className="rounded bg-blue-700 px-4 py-2 text-white">
  Guardar
</button>
```

Explica que `className` es el atributo usado en JSX. Las utilidades no sustituyen el conocimiento de CSS ni garantizan por sí mismas un diseño accesible o coherente. En la versión actual de la guía se usa la integración de Tailwind con Vite y configuración basada en CSS; no presentes `tailwind.config.js` como requisito.

## 8. Vite: desarrollar y preparar el frontend

Explica que **Vite es una herramienta de desarrollo y compilación**, no una alternativa a React ni a Laravel:

- `npm run dev`: inicia el servidor local de desarrollo y refleja los cambios.
- `npm run build`: genera los archivos del frontend preparados para publicar, normalmente en `dist/`.
- Su plugin integra Tailwind en el proceso de compilación.

Indica que el servidor de desarrollo de Vite no es el servidor de producción de Laravel.

## 9. Una funcionalidad de principio a fin

Usa como ejemplo **guardar una tarea**, sin imponer que los proyectos deban ser gestores de tareas:

1. La persona usuaria completa un formulario en React.
2. El cliente comprueba los datos y envía una petición HTTP a Laravel.
3. Laravel vuelve a validar, aplica las reglas y guarda la tarea en MySQL.
4. Laravel devuelve una respuesta JSON; React muestra el resultado o un error.

Señala qué tecnología participa en cada paso y por qué las validaciones del cliente no sustituyen a las del servidor.

## 10. Cómo organizaremos el código

Muestra un **repositorio Git por equipo**, con aplicaciones y dependencias separadas:

```text
proyecto-del-equipo/
├── backend/   # Laravel
├── frontend/  # React, TypeScript y Tailwind
├── docs/      # Documentación del equipo
└── README.md
```

Explica que el equipo comparte el repositorio, pero cada integrante configura su entorno local. Los archivos `.env` y las credenciales no se suben a Git. La separación permite comprobar y desplegar cada parte de manera independiente.

## 11. Cómo abordaremos el aprendizaje y el proyecto

Propón dos vías complementarias sin fijar una planificación todavía no aprobada:

1. **Aprender y practicar:** explorar conceptos y construir ejemplos pequeños.
2. **Aplicar al proyecto:** trasladar lo aprendido a la idea de cada equipo, con funcionalidades integradas.

Presenta como secuencia orientativa: preparar el entorno → comprender cada pieza → conectar cliente y API → desarrollar, probar y documentar → preparar el despliegue. Indicad que el calendario concreto y las actividades se comunicarán más adelante. Evita imponer sprints o su duración.

## 12. Calidad: una responsabilidad compartida

Explica que la aplicación debe contemplar desde el principio:

- **Interfaz:** accesibilidad, usabilidad y adaptación a distintos dispositivos.
- **Cliente:** eventos, formularios, validación y comunicación asíncrona.
- **Servidor y datos:** API, integridad de la información y control de acceso.
- **Equipo:** pruebas, documentación, planificación y seguimiento.

Aclara que estos aspectos se relacionan con DWC, DWS, DIW y el módulo de PI. Los resultados de aprendizaje y sus criterios están recogidos en el documento del curso; la planificación de las actividades y su aplicación a la evaluación está pendiente. No afirmes que la tecnología, por sí sola, cubre todos los resultados de aprendizaje.

## 13. Del repositorio al despliegue

Explica de manera introductoria que **CI** automatiza comprobaciones como pruebas o compilación, y que **CD** permite automatizar la entrega o el despliegue tras las comprobaciones. GitHub Actions es una opción para el repositorio del equipo.

Indica que el proyecto se desplegará utilizando **contenedores Docker**, con AWS o Microsoft Azure como destinos previstos. La solución concreta y las condiciones se definirán más adelante. Un despliegue sin Docker puede mencionarse como alternativa didáctica, sin sustituir el objetivo del proyecto. No prometas que todos los servicios serán gratuitos.

## 14. Aprender paso a paso

Normaliza que al principio aparezcan conceptos nuevos y errores. Sugiere una estrategia realista:

- Dividid el problema en pasos pequeños y probad cada uno.
- Leed los mensajes de error y consultad documentación fiable.
- Compartid lo aprendido con el equipo y pedid ayuda cuando sea necesario.
- Experimentad con los ejemplos y explicad qué hace el código antes de incorporarlo.

Evita prometer que se alcanzará la «maestría» en un número concreto de semanas.

## 15. Recursos y siguiente paso

Presenta enlaces breves a documentación oficial:

- Laravel: <https://laravel.com/docs/13.x>
- React: <https://react.dev/learn>
- TypeScript: <https://www.typescriptlang.org/docs/>
- Tailwind CSS: <https://tailwindcss.com/docs>
- Vite: <https://vite.dev/guide/>

Cerrad con la indicación: **«Preparad el entorno siguiendo la guía del curso y traed vuestras dudas»**. Pregunta para comprobar la comprensión: «Cuando guardamos un formulario, ¿qué responsabilidad tiene React y cuál tiene Laravel?».

---

## Notas para el tutor — no incluir en la presentación

### Actualización de la presentación anterior

Esta propuesta parte de [la presentación del curso pasado](./old/introduccion.pdf). Conserva la introducción a las tres tecnologías, la comparación con los fundamentos, el aprendizaje mediante práctica y la orientación a la documentación oficial. Los cambios principales son:

- Se sustituye el eCommerce obligatorio por una **idea distinta por equipo** y se retiran los sprints de dos semanas, no confirmados para este curso.
- Se incorporan **TypeScript, Vite, el recorrido de una petición y el repositorio único** con frontend y backend separados.
- Se añade el despliegue previsto con Docker y se presentan CI/CD como posibilidades, sin fijar todavía una implementación.
- Se evita afirmar que las herramientas garantizan la seguridad, la accesibilidad o un rendimiento concreto; también se eliminan promesas de tiempos de aprendizaje o de mercado laboral.
- Se actualiza Tailwind: la guía actual utiliza su plugin de Vite y el enfoque de configuración en CSS, no requiere crear `tailwind.config.js`.
- Se vinculan los aspectos tratados con los módulos, sin sustituir la planificación pendiente de actividades y evaluación.

### Material de apoyo y referencias

- [Guía de instalación y preparación del entorno](./instalacion-entorno.md).
- [Resultados de aprendizaje de los módulos](./RAS.md).
- [React: conceptos básicos](https://react.dev/learn).
- [Laravel: instalación y uso como API](https://laravel.com/docs/13.x/installation).
- [Tailwind CSS: variables de tema](https://tailwindcss.com/docs/theme).
- [Vite: guía de inicio](https://vite.dev/guide/).

Las versiones y la planificación concreta deben confirmarse antes de presentar la actividad. Este documento es el **guion para generar la presentación en Gamma**, no la presentación ya generada.
