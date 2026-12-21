# DocumentaAI

**Documentos bien hechos. Sin empezar de cero.**

DocumentaAI es una plataforma web que utiliza inteligencia artificial generativa para ayudar a redactar y gestionar documentos formales, como contratos, cartas, solicitudes, oficios e informes.

La plataforma permite elegir una plantilla o conversar con un asistente que recomienda una, completar los datos, adjuntar archivos de referencia y generar un borrador con Google Gemini. Después, el usuario puede revisar y editar el contenido, guardar versiones y exportar el documento a PDF o Word (DOCX).

> La IA propone un borrador; la revisión y la decisión final siempre corresponden al usuario.

## Demo

- **Aplicación:** https://documenta-ia.up.railway.app/
- **Video de demostración:** agregar enlace cuando esté publicado.
- **Repositorio:** https://github.com/123321juliocesar/documentaIA

## Problema y solución

La elaboración de documentos académicos, administrativos y profesionales suele realizarse manualmente: se buscan formatos anteriores, se copian y modifican datos, se redacta y corrige el contenido y, finalmente, los archivos se guardan en distintas carpetas.

Esto puede generar pérdida de tiempo, documentos con formatos inconsistentes y dificultad para recuperar versiones anteriores.

DocumentaAI centraliza este proceso mediante plantillas, generación asistida por IA, edición, control de versiones y exportación de documentos.

## Funcionalidades principales

- Registro e inicio de sesión de usuarios.
- Generación de documentos con IA según la plantilla, los campos y el contexto proporcionado.
- Asistente conversacional que orienta al usuario y sugiere plantillas.
- Catálogo de plantillas por tipo de documento.
- Editor enriquecido con formato de texto y autoguardado.
- Adjuntar archivos de referencia PDF, DOCX y TXT.
- Historial de versiones y restauración de versiones anteriores.
- Exportación a PDF y DOCX.
- Gestión de documentos: archivar, restaurar y eliminar documentos archivados.
- Panel de administración para gestionar usuarios, roles, tipos de documento y plantillas.
- Interfaz en español y quechua, tema claro y oscuro y diseño adaptable a dispositivos móviles.

## Capturas de pantalla

### Página principal

![Página principal de DocumentaAI](docs/images/pagina-principal.png)

### Inicio de sesión

![Inicio de sesión](docs/images/inicio-sesion.png)

### Panel de usuario

![Panel de usuario](docs/images/panel-usuario.png)

### Asistente con IA

![Asistente conversacional sugiriendo una plantilla](docs/images/asistente-ia.png)

### Catálogo de plantillas

![Catálogo de plantillas](docs/images/catalogo-plantillas.png)

### Editor de documentos

![Editor de documentos](docs/images/editor-documentos.png)

## Flujo de generación

El proceso de generación de documentos sigue estas etapas:

1. El usuario proporciona sus datos, selecciona una plantilla y, opcionalmente, adjunta archivos de referencia.
2. El sistema valida los campos obligatorios, el tipo y tamaño de los archivos.
3. El backend construye el prompt con las instrucciones de la plantilla y el contexto del usuario.
4. Google Gemini genera el borrador.
5. El usuario revisa y edita el documento, guarda versiones y lo descarga en PDF o DOCX.

![Diagrama del flujo de generación](docs/images/flujo-generacion.jpeg)

## Uso de inteligencia artificial

DocumentaAI integra **Google Gemini** mediante el SDK oficial `@google/genai`.

La IA interviene principalmente en:

- **Generación de documentos:** combina las instrucciones de la plantilla, los campos completados y el contexto adicional para proponer un borrador.
- **Archivos de referencia:** utiliza el contenido de archivos compatibles como contexto adicional.
- **Asistente conversacional:** interpreta la solicitud del usuario y recomienda una plantilla disponible.
- **Respuesta estructurada:** el backend valida la plantilla sugerida antes de crear el borrador.

### Uso responsable

- El sistema indica los datos faltantes en lugar de inventar DNI, fechas, montos o firmas.
- Los documentos generados deben ser revisados por una persona antes de utilizarse.
- La plataforma no garantiza validez legal ni sustituye asesoría profesional.
- Las claves y credenciales de los servicios externos deben mantenerse en variables de entorno y fuera del repositorio.

## Arquitectura

DocumentaAI utiliza una arquitectura cliente-servidor con un backend organizado en capas y una API REST:

- **Frontend:** Astro, React, Tailwind CSS y Tiptap.
- **Backend:** Node.js y Express.
- **Persistencia:** MySQL.
- **IA generativa:** Google Gemini.
- **Almacenamiento de archivos:** Cloudinary o almacenamiento local, según la configuración.
- **Integraciones adicionales:** SMTP para correo electrónico.

Flujo general:

`Navegador → Frontend → API REST → Rutas y middleware → Controladores → Servicios → Repositorios → MySQL`

## Tecnologías

| Área | Tecnologías |
|---|---|
| Frontend | Astro, React, Tailwind CSS, Tiptap |
| Backend | Node.js, Express |
| Base de datos | MySQL |
| Inteligencia artificial | Google Gemini (`@google/genai`) |
| Almacenamiento | Cloudinary / almacenamiento local |
| Seguridad | JWT, bcryptjs, Helmet, Zod |
| Documentos | DOCX, Docxtemplater, Mammoth, PDFKit |
| Correo | Nodemailer |
| Infraestructura | Docker, Docker Compose, Nginx |

## Base de datos

El sistema utiliza MySQL para almacenar la información estructurada de usuarios, roles, documentos, plantillas y otros componentes de la aplicación.

El respaldo SQL de desarrollo se encuentra en:

`database/Dump20261216_sanitizado.sql`

El esquema debe importarse en un servidor MySQL compatible. Las credenciales de conexión deben configurarse mediante variables de entorno; no deben incluirse credenciales reales en el repositorio.

## Instalación y configuración

### Requisitos

- Node.js, en las versiones compatibles con el frontend y backend.
- MySQL 8.0.16 o superior.
- Clave de API de Google Gemini.
- Opcional: Cloudinary y SMTP, según la configuración de almacenamiento y correo.

### Configuración

1. Clona el repositorio:

   ```bash
   git clone https://github.com/123321juliocesar/documentaIA.git
   cd documentaIA
   ```

2. Crea el archivo de variables de entorno a partir de la plantilla disponible:

   ```bash
   cp .env.example .env
   ```

3. Configura en `.env` las variables necesarias para MySQL, JWT, Gemini, almacenamiento, correo y URL de la aplicación.

4. Importa el respaldo SQL con un cliente MySQL compatible, si corresponde a la estructura de esta versión del proyecto.

5. Instala las dependencias y ejecuta los servicios siguiendo los scripts y las instrucciones vigentes de las carpetas `backend` y `frontend`.

> Antes de ejecutar estos pasos, verifica que los nombres de carpetas, scripts y variables coincidan con los archivos presentes en la rama del repositorio que vas a utilizar. Nunca publiques el archivo `.env` ni claves reales.

## Limitaciones y próximos pasos

Entre los aspectos identificados para mejorar se encuentran la evaluación de la calidad de los documentos generados con usuarios reales, las pruebas de integración con MySQL, la automatización de la instalación, la ampliación del catálogo de plantillas y la mejora de la accesibilidad.

## Equipo

Agregar aquí los nombres y roles de los integrantes del equipo.
