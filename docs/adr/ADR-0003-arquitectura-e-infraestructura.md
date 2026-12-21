# ADR-0003: Arquitectura e infraestructura de DocumentaAI

**Proyecto:** DocumentaAI   


## 1. Contexto

DocumentaAI necesita una arquitectura que permita desarrollar, desplegar y mantener independientemente el frontend y backend, facilitando el trabajo colaborativo y el crecimiento del sistema.

## 2. Decisión arquitectónica

Se decidió utilizar una arquitectura de frontend y backend separados, manteniendo el backend como un monolito modular organizado en capas.

Las tecnologías seleccionadas son:

- **Frontend:** Astro 6 y React 19.
- **Backend:** Node.js 24 y Express 5.
- **Base de datos:** MySQL 8.
- **Servidor web:** Nginx.
- **Contenedores:** Docker y Docker Compose.
- **Despliegue:** Dokploy.

Se descarta inicialmente una arquitectura de microservicios porque aumentaría la complejidad de desarrollo y mantenimiento para el equipo.

## 3. Infraestructura y ubicación de componentes

| Componente | Ubicación y ejecución |
|---|---|
| Frontend | Contenedor Docker con Nginx, puerto 3002. |
| Backend | Contenedor Docker con Express, puerto 3000. |
| MySQL | Servicio externo conectado mediante red Docker. |
| Archivos | Almacenamiento mediante Cloudinary, Netlify Blobs o local según configuración. |
| Inteligencia artificial | Servicios externos Gemini y OpenAI, consumidos desde el backend. |
| Despliegue | Docker Compose administrado mediante Dokploy. |

El frontend se comunica con el backend mediante API REST y Nginx funciona como proxy inverso para las solicitudes `/api/`.

## 4. Consecuencias de la decisión

**Ventajas:**
- Separación de responsabilidades.
- Desarrollo independiente del frontend y backend.
- Facilidad de mantenimiento y despliegue.
- Posibilidad de escalar los componentes por separado.

**Desventajas:**
- Mayor configuración de infraestructura.
- Dependencia de la comunicación entre servicios.
- Necesidad de administrar redes y variables de entorno.

## 5. Costo de modificar la arquitectura

| Cambio | Costo estimado |
|---|---|
| Modificar frontend | Bajo |
| Cambiar framework frontend | Alto |
| Cambiar tecnología backend | Alto |
| Cambiar MySQL | Alto |
| Cambiar almacenamiento | Medio-alto |
| Cambiar infraestructura Docker/Dokploy | Medio-alto |
| Migrar a microservicios | Alto |

Los costos representan complejidad técnica, tiempo de adaptación y posibles migraciones.

## 6. Seguridad

- Las credenciales se administran mediante variables de entorno.
- MySQL no debe exponerse públicamente.
- Las comunicaciones públicas utilizan HTTPS.
- Las claves de los proveedores de IA permanecen en el backend.

## 7. Conclusión

Se establece una arquitectura de frontend y backend independientes, con un backend modular y despliegue mediante Docker y Dokploy. Esta solución permite mantener el sistema organizado, facilitar el trabajo colaborativo y reducir la complejidad innecesaria de infraestructura.