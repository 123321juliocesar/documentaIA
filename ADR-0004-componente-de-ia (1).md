# ADR-0004 · Componente de IA

| Campo | Valor |
|---|---|
| Proyecto | DocumentaAI |
| Autora | Mildrely Laime Cervantes |
| Estado | Confirmado |

## 1. Contexto

DocumentaAI (Astro/React, API Express y MySQL) ayuda a crear y completar documentos a partir de plantillas Word, PDF o imagen. Hay que decidir en qué funciones se usa IA, con qué modelo, dónde se ejecuta, cuánto cuesta y qué ocurre cuando se equivoca.

**Criterio:** se usa IA solo cuando hay que interpretar lenguaje natural o el diseño de un archivo. Lo que se resuelve con reglas exactas se hace con código.

## 2. Decisión: incluir o descartar IA por función

| Función | ¿IA? | Justificación |
|---|---|---|
| Chat que orienta y sugiere una plantilla | Incluir | Interpreta lo que pide la persona. Solo puede elegir plantillas del catálogo activo. |
| Análisis de plantillas para detectar campos | Incluir como apoyo | Útil cuando no hay marcadores ni campos de formulario. |
| Relleno de campos | Incluir, limitado | Solo completa campos autorizados. |
| Generación del texto de un documento | Incluir, con revisión humana | Redacta un borrador, no un documento definitivo. |
| Edición conversacional | Incluir, limitada | Propone cambios puntuales o rellena espacios numerados. |
| Dictado y navegación por voz | Incluir como opcional | Usa el reconocimiento de voz del navegador. Siempre se puede escribir o hacer clic. |
| Detectar marcadores `{{campo}}` en DOCX y campos de PDF | Descartar | Se resuelve con código, sin costo y con resultado repetible. |
| Validar datos, permisos y cuotas | Descartar | Deben ser reglas estrictas. |
| Guardado, versiones, deshacer y exportación | Descartar | Son operaciones exactas. |
| Autenticación y recuperación de cuenta | Descartar | Es una función de seguridad. |
| Firmas y validez legal | Descartar | La IA no debe completar firmas ni certificar documentos. |

## 3. Qué modelo

| Rol | Proveedor y modelo | Cuándo se usa |
|---|---|---|
| Principal | Google Gemini, `gemini-3-flash-preview` | En todas las consultas. |
| Respaldo | OpenAI, `gpt-6.1-terra` | Cuando Gemini confirma que se agotó su cuota o saldo, o se alcanza el límite interno de Gemini. |

El respaldo **no** se activa ante caídas (500, 502, 503), tiempos de espera ni errores de autenticación. En esos casos se muestra un error y la persona puede reintentar o trabajar a mano.

**Cambio necesario:** `docker-compose.yml` y `.env.example` usan por defecto `gpt-4.1-mini`, que OpenAI [retirará de su API](https://developers.openai.com/api/docs/deprecations). Se decide cambiar el valor por defecto a `gpt-6.1-terra`, que ya figura en el `.env` local y tiene soporte en el adaptador. OpenAI recomienda `gpt-6-luna` como reemplazo; queda como alternativa por evaluar.

**Riesgo del principal:** es una versión *preview*. No se encontró un retiro anunciado, pero Google ya señala un [reemplazo recomendado](https://ai.google.dev/gemini-api/docs/deprecations). Se debe probar ese reemplazo antes de migrar.

## 4. Dónde corre

| Componente | Lugar de ejecución |
|---|---|
| Modelos Gemini y OpenAI | Nube del proveedor, mediante API. No se alojan modelos propios. |
| Llamadas, claves, cuotas y validaciones | Backend Express. Las claves nunca llegan al navegador. |
| Reconocimiento de voz | API del navegador (Web Speech). Según el navegador, el audio puede procesarse en servidores de su fabricante. |

**Privacidad:** los documentos y adjuntos enviados a la IA pueden contener DNI, nombres u otros datos personales y salen del servidor propio. Antes de usar datos reales se debe:

- Informar a las personas usuarias y obtener su consentimiento.
- Revisar las condiciones del plan contratado de cada proveedor. En particular, evitar el plan gratuito de Gemini con datos personales.
- Mantener `store: false` en OpenAI, como ya hace el código.

## 5. Cuánto cuesta

| Componente | Costo |
|---|---|
| OpenAI | USD 5 |
| Resto | Sin costo |

### Control del consumo

- Límites por usuario: 20 consultas por hora y 100 en 24 horas.
- Límites por administrador: 100 por hora y 500 en 24 horas.
- Los límites se cuentan por separado para cada proveedor.
- El consumo de tokens se registra en MySQL.

## 6. Qué se hace cuando se equivoca

**Principio:** la IA propone y la persona decide. Ningún documento se considera válido sin revisión humana.

| Error posible | Medida ya presente en el código |
|---|---|
| Inventa datos (DNI, fechas, montos, firmas) | Las instrucciones lo prohíben y piden dejar vacío o marcar `[PENDIENTE]`. Esto reduce el riesgo, pero no lo elimina. |
| Intenta cambiar partes no permitidas | El backend rechaza campos o espacios no autorizados. |
| Devuelve una respuesta mal formada | Se valida la respuesta estructurada y se muestra un error sin aplicar cambios. |
| Detecta mal un campo | En el análisis, una confianza menor a 0,75 exige confirmación visual. |
| Hace un cambio no deseado | Se pueden deshacer hasta 5 cambios y restaurar versiones guardadas. |
| Sigue instrucciones ocultas en un archivo | Los archivos se tratan como datos no confiables. |
| No responde a tiempo | Límite de 60 s por consulta y 45 s para analizar plantillas. |
| Se agota la cuota | Se usa el respaldo; si tampoco está disponible, se avisa. |

La edición manual sigue disponible aunque la IA falle.

### Brechas pendientes

1. Al preparar automáticamente una plantilla DOCX, el código marca como confirmadas las ubicaciones que logra resolver, incluso si la confianza era baja. Se debe conservar la confirmación humana por debajo de 0,75.
2. La generación de texto libre no verifica automáticamente los hechos. Se debe mostrar un aviso visible de "Borrador generado con IA: revise los datos".
3. El adaptador de OpenAI no envía la `temperature`, por lo que el respaldo puede comportarse distinto. Se deben probar ambos con los mismos casos.
4. Falta medir la calidad con un conjunto de plantillas de prueba anonimizadas: campos correctos, datos inventados y ediciones rechazadas.

## 7. Alternativas consideradas

| Alternativa | Motivo para no elegirla |
|---|---|
| No usar IA | Obligaría a identificar y llenar a mano las plantillas sin marcadores. |
| Modelo propio o local | Requiere infraestructura y mantenimiento, y habría que comprobar su calidad. |
| Un solo proveedor | Sin respaldo cuando se agota la cuota. |
| Que la IA reconstruya todo el archivo | Puede alterar el diseño, los sellos o el texto legal. |

## 8. Consecuencias

**Positivas**

- Menos tiempo para completar documentos.
- El original se conserva intacto.
- Se puede cambiar de modelo mediante variables de entorno.

**Negativas**

- Dependencia de servicios externos y de sus retiros de modelos.
- Envío de datos a terceros.
- Revisión humana obligatoria.

## 9. Cuándo revisar esta decisión

- Cuando un proveedor anuncie cambios, retiro de modelo o condiciones de datos.
- Cuando las pruebas muestren datos inventados o campos mal ubicados.
