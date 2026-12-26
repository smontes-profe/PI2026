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
| 5 | React: estado, eventos y formularios | Estado, eventos, validacion y expresiones regulares | Actividades 2 y 3 |
| 6 | Comunicacion asincrona con APIs | HTTP, JSON, fetch, estados de carga y errores | Actividades 4 y 5 |
| 7 | Laravel como API REST | Rutas, controladores, validacion y respuestas JSON | Actividad 5 |
| 8 | Laravel, Eloquent y MySQL | Migraciones, modelos, relaciones y operaciones CRUD | Actividad 6 |
| 9 | Accesibilidad, usabilidad y diseño adaptable | WCAG, navegacion por teclado, pruebas y navegadores | Actividad 7 |
| 10 | Seguridad y autenticacion basica | CORS, autorización, sesiones o tokens y proteccion de datos | Actividad 7 |
| 11 | Informacion externa y aplicaciones hibridas | Consumo de APIs, terceros, Stripe u otra API segura | Actividad 8 |
| 12 | Pruebas, documentacion y despliegue | CI/CD, Docker, GitHub Actions y despliegue en Azure o AWS | Actividad 9 |
| 13 | Planificacion y seguimiento del proyecto | Recursos, riesgos, tiempos, incidencias y cambios | Actividad 10 |

Las presentaciones 1, 2 y 3 ya tienen preparacion inicial en el repositorio. Las nuevas presentaciones deben dejarse como .md con los prompts para Gamma en la carpeta `docs/`.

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

### Actividad 3. Interaccion y carrito

**Objetivo:** gestionar eventos y estado en el cliente.

- Añadir productos al carrito y modificar cantidades.
- Implementar formularios controlados.
- Validar datos con eventos y expresiones regulares.
- Mostrar el resultado de la validacion sin perder el dato introducido.

**Producto:** carrito funcional y formulario con validacion.

**RAs relacionados:** DWC5, DWC6 y DIW6.

### Actividad 4. Comunicacion con una API simulada

**Objetivo:** incorporar comunicacion asincrona antes de conectar Laravel.

- Consultar una API publica o un servicio JSON local.
- Manejar peticiones, carga, respuesta y error.
- Representar los estados HTTP visibles en la interfaz.
- Comparar formato JSON, texto y otros formatos de intercambio.

**Producto:** catalogo que consume datos remotos y gestiona errores.

**RAs relacionados:** DWC7, DWS7 y DWS9.

### Actividad 5. Primera API REST en Laravel

**Objetivo:** implementar rutas y controladores para los productos.

- Crear rutas `GET`, `POST`, `PUT` y `DELETE`.
- Devolver respuestas JSON y códigos HTTP adecuados.
- Validar datos recibidos.
- Consumir la API desde React y documentar el contrato.

**Producto:** API REST de productos probada desde el navegador y desde una herramienta de peticiones.

**RAs relacionados:** DWS5, DWS6, DWS7 y DWC7.

### Actividad 6. Persistencia con MySQL

**Objetivo:** incorporar persistencia real y reglas de integridad.

- Crear migraciones y modelos Eloquent.
- Relacionar productos, categorias y pedidos o carrito.
- Implementar consultas, creación, actualización y eliminación.
- Probar la integridad y documentar el resultado.

**Producto:** CRUD persistente respaldado por MySQL.

**RAs relacionados:** DWS6, DWS5 y DWS9.

### Actividad 7. Accesibilidad, usabilidad y calidad visual

**Objetivo:** revisar la interfaz desde la perspectiva de la persona usuaria.

- Aplicar navegación por teclado y semantica HTML.
- Comprobar contraste, etiquetas, foco y mensajes.
- Verificar responsive design y distintos navegadores.
- Realizar una prueba breve de usabilidad con otro integrante del aula.

**Producto:** auditoria de accesibilidad y usabilidad con cambios aplicados.

**RAs relacionados:** DIW5, DIW6 y DWC6.

### Actividad 8. Integracion con un servicio externo

**Objetivo:** incorporar información o funcionalidad reutilizada de terceros.

- Elegir una API publica segura o un proveedor de pagos en modo prueba.
- Gestionar secretos y configuración mediante Laravel.
- Implementar el consumo desde el backend y evitar exponer credenciales.
- Documentar limitaciones, errores y condiciones del servicio.

**Producto:** integración funcional en modo desarrollo o prueba.

**RAs relacionados:** DWS9, DWS7 y DWC7.

### Actividad 9. Pruebas y despliegue automatizado

**Objetivo:** comprobar el proyecto completo y preparar su publicación.

- Crear pruebas de API y frontend relevantes.
- Ejecutar comprobaciones y build desde GitHub Actions.
- Construir imágenes Docker independientes para frontend y backend.
- Preparar una configuración de despliegue en Azure o AWS.

**Producto:** pipeline básico, Docker Compose o configuración de contenedores y evidencia de despliegue.

**RAs relacionados:** DWS5 a DWS9, DWC5 a DWC7, DIW5 y PI3/PI4.

### Actividad 10. Planificacion y cierre del proyecto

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
| DWC RA5 | Actividades 2 y 3: eventos, formularios, expresiones regulares y validación |
| DWC RA6 | Actividades 2, 3 y 7: componentes, DOM conceptual, contenido, estructura y acciones |
| DWC RA7 | Actividades 4, 5 y 8: comunicación HTTP, JSON, errores y frameworks |
| DWS RA5 | Actividades 1, 5 y 9: separación cliente-servidor, configuración y mantenibilidad |
| DWS RA6 | Actividades 5 y 6: API, MySQL, CRUD, integridad y seguridad |
| DWS RA7 | Actividades 4, 5 y 8: servicios REST, estándares, consumo y documentación |
| DWS RA8 | Actividades 5 y 6: generación dinámica desde Laravel y formularios validados |
| DWS RA9 | Actividades 4, 6 y 8: aplicaciones hibridas, terceros y repositorios externos |
| DIW RA5 | Actividades 2, 7 y 9: accesibilidad, verificación, navegadores y herramientas |
| DIW RA6 | Actividades 2, 3 y 7: usabilidad, estándares, navegación y periféricos |
| PI RA3 | Actividad 10 y planificación del proyecto en equipo |
| PI RA4 | Actividades 9 y 10: indicadores, incidencias, cambios y evaluación |

La cobertura completa se verificara mediante las tareas y entregables concretos de cada actividad. Las actividades no deben presentarse como una garantia automática de aprobar todos los criterios.

## 6. Ritmo recomendado

La duración exacta debe acordarse con el calendario del curso. Una secuencia razonable es:

1. Preparación y presentación del entorno.
2. React básico y diseño adaptable.
3. Estado, eventos y formularios.
4. Comunicación asincrona.
5. API REST con Laravel.
6. Persistencia con MySQL.
7. Accesibilidad y usabilidad.
8. Integración externa.
9. Pruebas y automatización.
10. Planificación y cierre.

## 7. Siguiente documentación a preparar

- Prompts de Gamma para la presentación sobre React y TypeScript.
- Prompts de Gamma para la presentación sobre eventos y formularios.
- Prompts de Gamma para la presentación sobre comunicación asincrona.
- Prompts de Gamma para Laravel como API REST.
- Prompts de Gamma para Laravel, Eloquent y MySQL.
- Prompts de Gamma para accesibilidad y usabilidad.
- Prompts de Gamma para seguridad y autenticacion.
- Prompts de Gamma para servicios externos y aplicaciones hibridas.
- Prompts de Gamma para pruebas, Docker y CI/CD.
- Guías y criterios de entrega de las diez actividades.
- Plantillas de evidencias, incidencias, cambios y revisión de usabilidad.
