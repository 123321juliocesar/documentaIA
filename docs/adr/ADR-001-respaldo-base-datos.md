# ADR-001: Selección de MySQL y estrategia de respaldo de la base de datos

- **Estado:** Aceptado
- **Fecha:** 30 de noviembre de 2026
- **Proyecto:** DocumentaAI
- **Categoría:** Arquitectura de datos

## 1. Contexto

DocumentaAI requiere un sistema gestor de bases de datos que permita almacenar, organizar y administrar la información necesaria para el funcionamiento de la aplicación.

Entre esta información se encuentran los usuarios, roles, documentos, versiones documentales, plantillas, tipos de documentos y registros relacionados con los servicios de inteligencia artificial.

Asimismo, se necesita disponer de un mecanismo que permita inicializar y recuperar la estructura de la base de datos en los diferentes entornos de desarrollo.

## 2. Decisión

Se establece MySQL como sistema gestor de bases de datos para DocumentaAI, debido a su capacidad para administrar información estructurada mediante tablas relacionadas, restricciones de integridad y consultas SQL.

Adicionalmente, se establece el uso de un respaldo SQL sanitizado que contenga la estructura de las tablas y datos de prueba, facilitando la configuración inicial de la base de datos.

## 3. Alternativas consideradas

- **MySQL:** sistema gestor relacional que permite organizar la información mediante tablas, relaciones y restricciones de integridad.
- **PostgreSQL:** alternativa relacional que ofrece funcionalidades avanzadas de gestión de datos.
- **SQLite:** alternativa ligera que almacena la información en archivos locales.

Se selecciona MySQL por su adecuación a las necesidades de persistencia y gestión de información de DocumentaAI.

## 4. Consecuencias

### Positivas

- Permite organizar la información mediante una estructura relacional.
- Facilita la integridad y consistencia de los datos.
- Permite gestionar las relaciones entre usuarios, documentos y demás entidades.
- Facilita la inicialización de la base de datos mediante un respaldo SQL.
- Proporciona datos de prueba para verificar el funcionamiento inicial del sistema.

### Consideraciones

- Se requiere disponer de un servidor MySQL compatible.
- Las credenciales de conexión deben gestionarse mediante variables de entorno.
- El respaldo debe mantenerse libre de información personal y credenciales.
- Se debe verificar la compatibilidad del respaldo con la versión de MySQL utilizada.

## 5. Implementación

El respaldo de la base de datos se ubicará en:

`database/Dump20261216_sanitizado.sql`

Para inicializar la base de datos se deberá crear el esquema correspondiente en MySQL e importar el archivo SQL mediante un cliente compatible.

## 6. Referencias

- Respaldo SQL: `Dump20261216_sanitizado.sql`.
- Sistema gestor de bases de datos: MySQL.