# Planificación de presentaciones y actividades

## 1. Criterio general

Las presentaciones introducen los conceptos y las actividades permiten practicarlos de forma individual. El proyecto final se desarrolla por equipos de 3 a 4 personas.

Como hilo conductor, se propone un **catálogo de productos con carrito**. Las actividades pueden terminar en un mini-proyecto completo, progresivo y ampliable. En la actividad final se puede sustituir el catálogo por otra propuesta que conserve:

- Frontend React con TypeScript y Tailwind CSS.
- Backend Laravel con API REST y MySQL.
- Comunicacion HTTP entre ambas aplicaciones.
- Accesibilidad, usabilidad y diseño adaptable.
- Pruebas, documentacion, seguimiento y despliegue.

Cada actividad comienza desde el estado de la anterior. Esto permite practicar conceptos nuevos sin obligar a memorizar estructuras nuevas en cada ejercicio.

## 2. Presentaciones previstas

| Orden | Presentacion | Contenido principal | Entregable asociado |
|---|---|---|---|
| 1 | Introduccion a Laravel, React y Tailwind CSS | Arquitectura general, responsabilidades y repositorio | Actividad 1 |
| 2 | Vite en el proyecto | Desarrollo, build y relaciones con las herramientas | Actividad 1 |
| 3 | Preparacion del entorno | Git, backend, frontend, MySQL y arranque local | Actividad 1 |
| 4 | React: componentes, props y TypeScript | Composicion, tipado y reutilizacion | Actividad 2 |
| 5 | Tailwind CSS: layout, responsive y estados | Container, box sizing, responsive, hover, focus, tema y dark mode | Actividad 3 |
| 6 | React: estado, eventos y formularios | Estado, eventos, validacion y expresiones regulares | Actividad 4 |
| 7 | Laravel, Eloquent y MySQL | Migraciones, modelos, relaciones y operaciones CRUD | Actividad 5 |
| 8 | Laravel como API REST | Rutas, controladores, validacion y respuestas JSON | Actividad 6 |
| 9 | Comunicacion asincrona con APIs | HTTP, JSON, fetch, estados de carga y errores | Actividades 7 y 8 |
| 10 | Accesibilidad, usabilidad y diseño adaptable | WCAG, navegacion por teclado, pruebas y navegadores | Actividad 9 |
| 11 | Seguridad y autenticacion basica | CORS, autorización, sesiones o tokens y proteccion de datos | Actividad 10 |
| 12 | Informacion externa y aplicaciones hibridas | Consumo de APIs, terceros, Stripe u otra API segura | Actividad 11 |
| 13 | Pruebas, documentacion y despliegue | CI/CD, Docker, GitHub Actions y despliegue en Azure o AWS | Actividad 12 |
| 14 | Planificacion y seguimiento del proyecto | Recursos, riesgos, tiempos, incidencias y cambios | Actividad 13 |

Las nuevas presentaciones se prepararán como archivos .md con los prompts para Gamma en la carpeta `docs/presentaciones/`.

## 3. Actividades individuales

Las actividades son individuales y se realizan con el mismo mini-proyecto incremental.

### Actividad 1. Preparacion y estructura base

**Objetivo:** crear el repositorio con frontend y backend separados y comprobar que ambos arrancan.

- Configurar Laravel, React, TypeScript, Tailwind, Vite y MySQL.
- Crear la estructura `backend/`, `frontend/`.
- Configurar el archivo `.env` local sin subir secretos.
- Verificar las tablas iniciales y ejecutar `npm run dev` y `npm run build`, y asegurarnos de que todo funciona.
- Editar el return de la App principal de React para que muestre un texto con estilo de Tailwind que ponga "Helloworld".

**Producto:** estructura preparada, README inicial y registro de comprobaciones.

**RAs relacionados:** DWS5, PI3 y PI4.

### Actividad 2. Catalogo estatico

**Objetivo:** construir la interfaz inicial del catalogo.

- Crear componentes reutilizables con props tipadas.
- Mostrar una lista de productos desde datos locales.
- Aplicar Tailwind con diseño adaptable.
- Crear estados vacio y sin coincidencias.

**Producto:** listado visual de productos con cabecera, filtros basicos y tarjetas.

**RAs relacionados:** DWC6, DWS5 y DIW6.

### Actividad 3. Diseño adaptativo del catálogo con Tailwind

**Objetivo:** mejorar el catálogo estático aplicando los conceptos principales de Tailwind CSS.

- Configurar el tema del proyecto con colores, tipografía y espacios propios.
- Aplicar `container`, `box-sizing`, posición, display y distribución en los principales elementos.
- Construir una cuadrícula adaptable para móvil, tablet y escritorio.
- Utilizar variantes responsive y reorganizar el catálogo en distintos tamaños.
- Aplicar estados `hover`, `focus`, `focus-visible`, `active` y `disabled`.
- Implementar un modo oscuro mediante `dark`.
- Mantener contraste, jerarquía visual y semántica accesible.
- No incorporar todavía estado, formularios ni comunicación con Laravel.

**Producto:** catálogo estético mejorado, tema personalizado, modo claro/oscuro y estados visuales comprobados.

**RAs relacionados:** DWC6, DWS5 y DIW5/DIW6.

### Actividad 4. Interaccion y carrito

**Objetivo:** gestionar eventos y estado en el cliente.

- Añadir productos al carrito y modificar cantidades.
- Implementar formularios controlados.
- Validar datos con eventos y expresiones regulares.
- Mostrar el resultado de la validacion sin perder el dato introducido.

**Producto:** carrito funcional y formulario con validacion.

**RAs relacionados:** DWC5, DWC6 y DIW6.

### Actividad 5. Persistencia con Laravel y MySQL

**Objetivo:** diseñar y crear la estructura de datos del catálogo con Laravel y MySQL antes de conectar el frontend.

- Diseñar las tablas y relaciones necesarias para productos y categorías.
- Crear migraciones y modelos Eloquent con sus relaciones.
- Introducir datos de prueba y realizar consultas, inserciones, actualizaciones y eliminaciones.
- Comprobar restricciones e integridad y documentar las pruebas.

**Producto:** base de datos del catálogo, migraciones y modelos Eloquent probados. Lo aprendido podrá trasladarse al diseño de la base de datos del proyecto de cada equipo.

**RAs relacionados:** DWS6.

### Actividad 6. Primera API REST en Laravel

**Objetivo:** implementar rutas y controladores para los productos.

- Crear rutas `GET`, `POST`, `PUT` y `DELETE`.
- Devolver respuestas JSON y códigos HTTP adecuados.
- Validar datos recibidos.
- Utilizar los modelos y la base de datos de la Actividad 5.
- Probar la API con una herramienta de peticiones y documentar su contrato.

**Producto:** API REST de productos persistente, probada y documentada. La conexión con React se abordará en la Actividad 8.

**RAs relacionados:** DWS5, DWS6 y DWS7.

### Actividad 7. Comunicación con una API simulada

**Objetivo:** practicar la comunicación asíncrona en React antes de conectar la API propia.

- Consultar una API pública o un servicio JSON local.
- Manejar peticiones, carga, respuesta y error.
- Actualizar la interfaz con los datos recibidos.
- Analizar JSON y otro formato de intercambio y documentar las pruebas.

**Producto:** catálogo que consulta datos de prueba y muestra los estados de carga y error.

**RAs relacionados:** DWC7 y DWS7; DWS9 si se utiliza información de terceros.

### Actividad 8. Conexión de React con la API Laravel

**Objetivo:** integrar el frontend con la API y la base de datos desarrolladas en las actividades 5 y 6.

- Sustituir los datos locales del catálogo por peticiones a la API propia.
- Gestionar carga, errores y respuestas sin resultados.
- Implementar y probar desde el cliente las operaciones de productos previstas en la API.
- Configurar la comunicación entre orígenes cuando sea necesario y verificar la validación del servidor.

**Producto:** aplicación integrada con React, API Laravel y MySQL, con pruebas documentadas del flujo completo.

**RAs relacionados:** DWC7, DWS6 y DWS7.

### Actividad 9. Accesibilidad, usabilidad y calidad visual

**Objetivo:** revisar la interfaz desde la perspectiva de la persona usuaria.

- Aplicar navegación por teclado y semantica HTML.
- Comprobar contraste, etiquetas, foco y mensajes.
- Verificar responsive design y distintos navegadores.
- Realizar una prueba breve de usabilidad con otro integrante del aula.

**Producto:** auditoria de accesibilidad y usabilidad con cambios aplicados.

**RAs relacionados:** DIW5, DIW6 y DWC6.

### Actividad 10. Seguridad y autenticación básica

**Objetivo:** proteger las operaciones que lo requieran y comprender el control de acceso en el cliente y el servidor.

- Identificar operaciones públicas y protegidas, y definir permisos para los roles necesarios.
- Implementar autenticación y autorización con el mecanismo que se acuerde para Laravel y React.
- Comprobar el acceso permitido y denegado, la validación del servidor y el manejo seguro de la configuración.
- Documentar las decisiones y pruebas sin incluir credenciales.

**Producto:** acceso protegido para las operaciones seleccionadas y evidencia de las comprobaciones.

**RAs relacionados:** DWS5 y DWS6; los criterios concretos se determinarán al elaborar el enunciado.

### Actividad 11. Integracion con un servicio externo

**Objetivo:** incorporar información o funcionalidad reutilizada de terceros.

- Elegir una API publica segura o un proveedor de pagos en modo prueba.
- Gestionar secretos y configuración mediante Laravel.
- Implementar el consumo desde el backend y evitar exponer credenciales.
- Documentar limitaciones, errores y condiciones del servicio.

**Producto:** integración funcional en modo desarrollo o prueba.

**RAs relacionados:** DWS9, DWS7 y DWC7.

### Actividad 12. Pruebas y despliegue automatizado

**Objetivo:** comprobar el proyecto completo y preparar su publicación.

- Crear pruebas de API y frontend relevantes.
- Ejecutar comprobaciones y build desde GitHub Actions.
- Construir imágenes Docker independientes para frontend y backend.
- Preparar una configuración de despliegue en Azure o AWS.

**Producto:** pipeline básico, Docker Compose o configuración de contenedores y evidencia de despliegue.

**RAs relacionados:** DWS5 a DWS9, DWC5 a DWC7, DIW5 y PI3/PI4.

### Actividad 13. Planificacion y cierre del proyecto

**Objetivo:** practicar la gestion del trabajo y la documentacion.

- Elaborar una planificación con recursos, permisos, riesgos y tiempos.
- Establecer indicadores y un procedimiento de incidencias.
- Registrar cambios y decisiones técnicas.
- Preparar una valoración económica razonada.
- Recoger documentación final, pruebas y participación del usuario.

**Producto:** expediente básico del proyecto individual que puede ampliarse al proyecto en equipo.

**RAs relacionados:** PI3 y PI4.

## 4. Evidencias mínimas por actividad

Cada actividad debe incluir:

1. Código en el repositorio.
2. Capturas o resultados de las comprobaciones.
3. Breve explicación de las decisiones técnicas.
4. Pruebas realizadas y errores encontrados.
5. Mapeo con los criterios de evaluación que cubre.

Las evidencias deben concentrarse en resultados observables. No basta con entregar documentación sin mostrar el funcionamiento.

## 5. Cobertura principal de RAs

| Módulo y RA | Cobertura didáctica |
|---|---|
| DWC RA5 | Actividad 4: eventos, formularios, expresiones regulares y validación |
| DWC RA6 | Actividades 2, 3, 4 y 9: componentes, DOM, contenido, estructura y acciones |
| DWC RA7 | Actividades 7 y 8: comunicación asíncrona, formatos, errores y actualización de la interfaz |
| DWS RA5 | Actividades 1, 6, 10 y 12: separación cliente-servidor, configuración, lógica y pruebas |
| DWS RA6 | Actividades 5, 6, 8 y 10: MySQL, operaciones sobre datos, integridad y control de acceso |
| DWS RA7 | Actividades 6, 8 y 11: desarrollo, consumo, verificación y documentación de servicios |
| DWS RA8 | Cobertura pendiente de concretar: la API JSON y el cliente React separado no demuestran por sí solos la generación de páginas con código de servidor embebido |
| DWS RA9 | Actividades 7 y 11: consumo de información y funcionalidades externas; otros criterios requieren evidencias adicionales |
| DIW RA5 | Actividades 3 y 9: accesibilidad, contraste, verificación y navegadores |
| DIW RA6 | Actividades 2, 3 y 9: usabilidad, estándares, navegación y periféricos |
| PI RA3 | Actividad 13 y planificación del proyecto en equipo |
| PI RA4 | Actividades 12 y 13: indicadores, incidencias, cambios y evaluación |

La cobertura completa se verificara mediante las tareas y entregables concretos de cada actividad. Las actividades no deben presentarse como una garantia automática de aprobar todos los criterios.

## 6. Ritmo recomendado

La duración exacta debe acordarse con el calendario del curso. Una secuencia razonable es:

1. Preparación y presentación del entorno.
2. React básico y diseño adaptable.
3. Tailwind CSS: layout, responsive, estados y tema.
4. Estado, eventos y formularios.
5. Persistencia con Laravel, Eloquent y MySQL.
6. API REST con Laravel.
7. Comunicación asíncrona con una API simulada.
8. Conexión de React con la API Laravel.
9. Accesibilidad y usabilidad.
10. Seguridad y autenticación básica.
11. Integración externa.
12. Pruebas y automatización.
13. Planificación y cierre.

## 7. Siguiente documentación a preparar

- Enunciado y criterios de entrega para la Actividad 4: interacción, carrito y formularios.
- Prompts de Gamma para Laravel, Eloquent y MySQL.
- Enunciado y criterios de entrega para la Actividad 5: persistencia con Laravel y MySQL.
- Prompts de Gamma para Laravel como API REST y enunciado de la Actividad 6.
- Prompts de Gamma para comunicación asíncrona y enunciados de las actividades 7 y 8.
- Prompts de Gamma para accesibilidad y usabilidad.
- Prompts de Gamma para seguridad y autenticacion.
- Prompts de Gamma para servicios externos y aplicaciones hibridas.
- Prompts de Gamma para pruebas, Docker y CI/CD.
- Completar los enunciados y criterios de entrega de las actividades pendientes.
- Concretar evidencias adicionales para los CCEE que aún no estén cubiertos.
- Plantillas de evidencias, incidencias, cambios y revisión de usabilidad.
