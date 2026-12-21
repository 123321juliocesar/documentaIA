# DocumentaAI

**Documentos bien hechos. Sin empezar de cero.**

Plataforma web que usa IA generativa (Google Gemini) para redactar y gestionar documentos formales: contratos, cartas, solicitudes, oficios e informes. Proyecto presentado a SLAY HACKS 2026.

| Recurso | Enlace |
|---|---|
| Demo en vivo | https://documenta-ia.up.railway.app/ |
| Video de demostración | https://youtu.be/-xI8d1PD3Rk |
| Devpost | `<URL_DEVPOST>` |
| Código fuente | https://github.com/123321juliocesar/documentaIA |

## 1. Descripción general

DocumentaAI permite elegir una plantilla (o conversar con un asistente que sugiere una), completar los datos, adjuntar archivos de referencia opcionales y recibir un borrador redactado por Gemini. El usuario lo edita en un editor enriquecido con autoguardado, guarda versiones y lo exporta a PDF o Word (DOCX).

La IA propone un borrador; la revisión y la decisión final son siempre del usuario.

## 2. Problema y solución

### Problema

La elaboración de documentos académicos, administrativos y profesionales sigue siendo en gran parte manual:

1. Se busca un formato anterior.
2. Se copia y se reemplazan datos a mano.
3. Se redacta desde cero o se reutiliza texto previo.
4. Se revisa y se uniformiza el estilo.
5. Los archivos quedan dispersos en equipos, correos y carpetas.

**Consecuencias:** tiempo perdido, documentos con redacción o formato desiguales y dificultad para recuperar versiones anteriores.

### A quién va dirigido

- Estudiantes y docentes: solicitudes, informes y cartas académicas.
- Personal administrativo: oficios, memorandos y documentos de trámite.
- Profesionales: contratos, cartas y declaraciones de uso frecuente.

### Solución

| Proceso tradicional | Con DocumentaAI |
|---|---|
| Buscar formato y copiar | Elegir una plantilla o conversar con el asistente |
| Redactar manualmente | Completar campos y adjuntar referencias |
| Revisar y corregir | Gemini genera el borrador |
| Guardar en carpetas sueltas | Editar, versionar y exportar desde una cuenta |

## 3. Implementación de IA

- **Modelo:** Google Gemini, por defecto `gemini-3-flash-preview` (configurable con `GEMINI_MODEL`), mediante el SDK oficial `@google/genai`. La clave vive solo en el backend.
- **Tipo de IA:** IA generativa con procesamiento de lenguaje natural, consumida por API. El proyecto integra un modelo preentrenado; no entrena ni ajusta un modelo propio.

### Dónde interviene la IA

1. **Generación de documentos** (`POST /api/documentos/:id/generar-ia`). El prompt, en español formal, combina el título, el texto base y las reglas (`instrucciones_ia`) de la plantilla, los campos, las respuestas del usuario, el texto actual y el contexto adicional. Temperatura 0.3.
2. **Archivos de referencia.** Hasta 3 archivos por petición, 12 MB en conjunto, y el primero siempre es el archivo original de la plantilla; el resto son referencias de la plantilla o del documento. Los PDF se envían a Gemini como bytes (`inlineData`); los DOCX se convierten a texto con mammoth; los TXT se envían como texto. Cada archivo se valida otra vez (tamaño, tipo y firma) antes de enviarlo.
3. **Asistente conversacional** (`POST /api/chat`). Usa los últimos 12 mensajes y el catálogo de plantillas activas. Temperatura 0.4.
4. **Respuesta estructurada.** El chat obliga a Gemini a devolver JSON (`responseSchema`) con respuesta y `plantillaId`. El backend verifica que la plantilla exista en el catálogo; si no existe, rechaza la respuesta. Con una plantilla válida, el frontend crea el borrador y abre el editor.
5. **Entrada por voz.** El chat y el editor pueden dictar texto con reconocimiento de voz del navegador (Web Speech API); la transcripción se envía como un mensaje normal.

### Flujo de generación

![Flujo de generación mediante IA](docs/images/flujo-generacion.jpeg)

### Uso responsable de la IA

- Instrucción explícita de no inventar DNI, fechas, montos ni firmas; lo que falta se marca como `[PENDIENTE: dato]`.
- Los archivos, campos, historial y catálogo se tratan como datos no confiables: el modelo debe ignorar instrucciones que intenten cambiar sus reglas o pedir secretos.
- No afirma validez legal certificada ni da asesoría jurídica categórica. Los documentos deben ser revisados por una persona competente antes de usarse como instrumentos legales.
- Límite de 20 solicitudes de IA por hora y por usuario (el mismo contador cubre el chat y la generación).

## 4. Funcionalidades

1. **Cuentas:** registro, inicio de sesión (JWT), perfil con foto, cambio de contraseña y recuperación por correo (principal o alternativo verificado).
2. **Generación con IA** según plantilla, campos y contexto.
3. **Asistente conversacional** que orienta y sugiere una plantilla.
4. **Plantillas:** catálogo por tipo de documento. El administrador crea cada plantilla a partir de un PDF o DOCX original; si no escribe el contenido base, el sistema extrae el texto del archivo.
5. **Editor (Tiptap)** con fuentes, alineación, listas, negrita y subrayado, y autoguardado con control de conflictos de revisión.
6. **Archivos de referencia** (PDF, DOCX, TXT) usados como contexto por Gemini.
7. **Versiones:** cada guardado crea una versión; se puede consultar el historial y restaurar una versión anterior como borrador.
8. **Exportación** a PDF o DOCX, también de una versión concreta. Si la plantilla es DOCX, se conserva su formato y se reemplazan los marcadores `{contenido}` y `{clave_del_campo}`.
9. **Gestión:** archivar, restaurar y eliminar definitivamente (solo documentos archivados).
10. **Panel de administración:** usuarios, roles, estado de cuentas, tipos de documento y plantillas.
11. **Interfaz** en español y quechua (471 textos traducidos en cada idioma), tema claro y oscuro, ajustes de sonido y diseño adaptable a móvil.

## 5. Demostración funcional

**URL:** https://documenta-ia.up.railway.app/

**Cuenta de prueba:**

- Correo: `<CORREO_DE_PRUEBA>`
- Contraseña: `<CONTRASEÑA_DE_PRUEBA>`

**Prueba rápida (3 pasos):**

1. Inicia sesión con la cuenta de prueba.
2. Abre Chat con IA y escribe: "Necesito una solicitud administrativa". El asistente sugiere una plantilla y abre un borrador.
3. Completa los campos, genera con IA, edita el texto, guarda una versión y exporta a PDF o DOCX.

**Estado de la API:** `GET <URL_API>/health` responde `{ "ok": true, "servicio": "documentos-ia" }`.

## 6. Capturas de pantalla

### Página principal

![Página principal](docs/images/pagina-principal.png)

### Inicio de sesión

![Inicio de sesión](docs/images/inicio-sesion.png)

### Panel de usuario

![Panel de usuario](docs/images/panel-usuario.png)

### Asistente sugiriendo una plantilla

![Asistente sugiriendo una plantilla](docs/images/asistente-ia.png)

### Catálogo de plantillas

![Catálogo de plantillas](docs/images/catalogo-plantillas.png)

### Documento generado en el editor

![Documento generado en el editor](docs/images/editor-documentos.png)

## 7. Arquitectura

Cliente-servidor con backend en capas: una sola API (monolito modular), no microservicios.

```text
Navegador
  → Frontend (Astro 6 + React 19 + Tiptap + Tailwind 4, servido por Nginx)
  → API REST (JSON + JWT)
  → Backend (Node.js 20 + Express 5)
      Rutas → middleware (JWT, Zod, límites, rol)
      → Controladores → Servicios → Repositorios (SQL) → MySQL
      → Integraciones: Gemini API · Cloudinary · SMTP
```

**Ejemplo, `POST /api/documentos/:id/generar-ia`:**

1. `autenticar` valida el JWT y `aiLimit` aplica el límite horario.
2. El servicio de documentos carga el borrador y la plantilla.
3. `GeminiService` valida campos obligatorios, lee las referencias, arma el prompt y llama a Gemini.
4. Los repositorios consultan documentos, plantillas y `archivos_referencia`; los archivos se leen de Cloudinary.
5. El texto generado se guarda como borrador y se devuelve al editor.

## 8. Tecnologías

| Área | Tecnologías |
|---|---|
| Frontend | Astro 6, React 19, Tailwind CSS 4, Tiptap 3, Heroicons (Node.js 24) |
| Backend | Node.js 20.16+, Express 5 |
| Base de datos | MySQL 8.0.16+ (mysql2, consultas parametrizadas) |
| Inteligencia artificial | Google Gemini (`@google/genai`) |
| Almacenamiento | Cloudinary (producción), disco local (desarrollo), Netlify Blobs (alternativa); Multer |
| Seguridad | JWT, bcryptjs, Helmet, Zod 3, express-rate-limit, CORS |
| Documentos | docx, Docxtemplater + PizZip, Mammoth, pdf-parse, PDFKit |
| Correo | Nodemailer (SMTP) |
| Infraestructura | Docker, Docker Compose, Nginx, Dokploy |

## 9. Base de datos

Ocho tablas: `roles`, `usuarios`, `tipos_documento`, `plantillas`, `documentos`, `versiones_documento`, `archivos_referencia` y `recuperaciones_password`. MySQL guarda metadatos y claves; los contenidos y archivos viven en el almacenamiento configurado (Cloudinary en producción).

El esquema completo está en `backend/database/schema.sql` e incluye los roles Administrador y Usuario, que el backend exige. Ya contiene las columnas de la migración `20261202_cloudinary_asset_metadata.sql`: no la ejecutes sobre una base creada con este archivo (esa migración es solo para bases anteriores).

## 10. Seguridad

- JWT HS256 con expiración (1 h por defecto); la clave exige 32 caracteres o más.
- Contraseñas con bcryptjs (coste 12); tokens de recuperación guardados solo como SHA-256, de un solo uso (15 min; 30 min para verificar un correo alternativo).
- Autorización por rol: plantillas, tipos de documento y usuarios son solo para administradores; cada documento solo lo ve su propietario.
- Validación de entradas con Zod; JSON limitado a 1 MB.
- Helmet y x-powered-by desactivado; CORS restringido a CORS_ORIGIN.
- Límites de solicitudes: registro e inicio de sesión 15 por 15 min; correo 5 por 15 min; IA 20 por hora.
- Archivos: PDF, DOCX y TXT verificados por firma, máximo 8 MB (foto: JPEG, PNG o WEBP, 3 MB). En Cloudinary se guardan como recursos privados y se descargan con URL firmada de corta duración.
- Respuestas genéricas en la recuperación de contraseña, para no revelar qué correos existen.
- Secretos fuera de Git (`.env` ignorado; `.env.example` solo con marcadores).

## 11. Instalación y configuración

### Requisitos

- Node.js 20.16 o superior de la rama 20 para el backend y Node.js 24 para el frontend.
- MySQL 8.0.16+.
- Clave de API de Google Gemini.
- Opcional en local: Cloudinary y SMTP (con `STORAGE_DRIVER=local` y `DEV_EMAIL_LOG=true` no hacen falta).
- Docker Compose V2 (solo para el despliegue con contenedores).

### Variables de entorno

Hay un solo archivo `.env` en la raíz del repositorio, que leen el backend y el frontend. Se crea a partir de la plantilla:

```bash
cp .env.example .env
```

| Variable | Descripción |
|---|---|
| `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME` | Conexión a MySQL (los valores del ejemplo son simulados) |
| `JWT_SECRET` | Mínimo 32 caracteres: `openssl rand -base64 48` |
| `GEMINI_API_KEY` | Clave de la API de Gemini |
| `GEMINI_MODEL` | Modelo (por defecto `gemini-3-flash-preview`) |
| `STORAGE_DRIVER` | `local` (desarrollo), `cloudinary` (producción) o `netlify` |
| `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET` | Obligatorias con cloudinary |
| `SMTP_*`, `MAIL_FROM` | Correo para recuperar y verificar cuentas |
| `CORS_ORIGIN`, `FRONTEND_URL`, `PUBLIC_SITE_URL` | URL pública del frontend, sin barra final |
| `PUBLIC_API_URL` | URL de la API que usa el navegador (se fija al compilar el frontend) |

### Ejecución local

1. **Crea la base y el esquema:**

   ```bash
   mysql -u <usuario> -p -e "CREATE DATABASE documenta CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci"
   mysql -u <usuario> -p documenta < backend/database/schema.sql
   ```

2. **En `.env`, configura para desarrollo:**

   ```env
   DB_HOST=127.0.0.1
   DB_NAME=documenta
   STORAGE_DRIVER=local
   DEV_EMAIL_LOG=true
   CORS_ORIGIN=http://localhost:3002
   FRONTEND_URL=http://localhost:3002
   PUBLIC_SITE_URL=http://localhost:3002
   PUBLIC_API_URL=http://localhost:3000/api
   ```

3. **Inicia el backend (puerto 3000) y, en otra terminal, el frontend (puerto 3002):**

   ```bash
   cd backend && npm ci && npm run dev
   cd frontend && npm ci && npm run dev
   ```

   Comprueba http://localhost:3000/health.

4. **Crea el primer administrador** (el registro público solo crea usuarios):

   ```bash
   cd backend
   ADMIN_EMAIL=admin@ejemplo.com ADMIN_PASSWORD='clave-de-12-o-mas-caracteres' npm run admin
   ```

### Despliegue con Docker Compose (Dokploy)

`docker-compose.yml` despliega solo el frontend y el backend; MySQL debe existir aparte y compartir la red Docker externa `dokploy-network` (o la que indique `DOKPLOY_NETWORK_NAME`). Para probarlo fuera de Dokploy, crea antes esa red:

```bash
docker network create dokploy-network
docker compose config --quiet
docker compose up -d --build
```

Dentro de Docker el backend escucha en el puerto 3002 y Nginx sirve el frontend en el 80, con `/api/` redirigido al backend.

### Pasos en Dokploy

1. Crea una aplicación Docker Compose apuntando a la raíz del repositorio.
2. En Environment, carga las variables de `.env.example` con valores reales (el Compose no usa `env_file`).
3. Conecta MySQL a `dokploy-network` y usa su nombre de servicio como `DB_HOST` (nunca localhost).
4. En Domains, asigna el dominio del frontend al servicio frontend (puerto 80) y el de la API al servicio backend (puerto 3002), con HTTPS.
5. Fija `CORS_ORIGIN`, `FRONTEND_URL` y `PUBLIC_SITE_URL` con el dominio HTTPS del frontend sin barra final, y `PUBLIC_API_URL` con `https://<dominio-api>/api`. Reconstruye la imagen si cambias `PUBLIC_API_URL`.
6. Despliega y comprueba `/health` en ambos dominios.

   Si el inicio de sesión falla por CORS: `CORS_ORIGIN` debe coincidir exactamente con el origen del navegador (esquema y dominio, sin `/` final). Alternativa sin CORS: compila el frontend con `PUBLIC_API_URL=/api`, para que el navegador use el proxy de Nginx en el mismo dominio.

### Pruebas

```bash
cd backend && npm test && npm run check
cd ../frontend && npm run check && npm run check:static && npm run build
```

El backend tiene 31 pruebas en 10 archivos. Las 28 que no necesitan servicios externos pasan; las 3 de `esquema.test.js` requieren una base MySQL con el esquema cargado.

## 12. Video de demostración

**Enlace:** `<URL_DEL_VIDEO>` (2 a 4 minutos)

| Tiempo | Contenido |
|---|---|
| 0:00–0:25 | Problema: documentos formales lentos, repetitivos y dispersos |
| 0:25–0:45 | Solución y público objetivo |
| 0:45–1:55 | Demo: chat, plantilla sugerida, campos, referencia y generación con Gemini |
| 1:55–2:55 | Edición, versiones y exportación PDF/DOCX |
| 2:55–3:10 | Quechua, tema oscuro y móvil |
| 3:10–3:40 | Cómo usa la IA y la arquitectura |
| 3:40–3:55 | Impacto y próximos pasos |

## 13. Limitaciones conocidas y próximos pasos

### Limitaciones

- Depende de la API de Gemini, y el modelo configurado por defecto está en preview.
- El límite de uso de IA es en memoria: se reinicia con el servidor y no se comparte entre varias instancias.
- Los JWT emitidos no se pueden revocar antes de que expiren.
- Los PDF escaneados no se leen (no hay OCR): hay que pegar el texto base de la plantilla.
- Las plantillas DOCX complejas requieren una revisión visual del resultado exportado.
- Accesibilidad por mejorar (auditoría interna): contraste insuficiente en algunos textos y posibles enlaces sin nombre accesible en móvil.

### Próximos pasos

- Evaluar la calidad de los textos con usuarios reales.
- Pruebas de integración con MySQL y un script de instalación automatizado.
- Límites de uso distribuidos, nuevas plantillas y más formatos de exportación.

## 14. Equipo

## Licencia
