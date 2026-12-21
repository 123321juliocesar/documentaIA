import fs from 'node:fs';
const additions = `
Completa únicamente los campos autorizados. No inventes datos que no estén proporcionados.|Saqisqa pampakunallata hunt'apay. Mana qusqa willaykunata ama paqarichiychu.
No se pudo cargar esta información.|Kay willayta mana apamuyta atikurqanchu.
No se pudieron cargar las referencias.|Yanapaq qillqakunata mana apamuyta atikurqanchu.
Archivo editable de la plantilla|Ñawpaq ruwasqapa allichana kipun
Archivo original de la plantilla|Ñawpaq ruwasqapa qallariy kipun
No se pudo cargar la vista previa del original: {value0}|Qallariy kipupa ñawpaq qhawariyninta mana apamuyta atikurqanchu: {value0}
No se pudo cargar la plantilla.|Ñawpaq ruwasqata mana apamuyta atikurqanchu.
El archivo no debe superar los 8 MB.|Kipuqa 8 MB nisqamanta ama aswan hatunchu kachun.
El análisis terminó, pero no se pudo registrar el consumo de tokens. Revisa la configuración de MySQL.|Qhawariyqa tukurqañam, ichaqa token llamk'achisqata mana waqaychayta atikurqanchu. MySQL wakichiyninta qhaway.
El análisis tardó demasiado. El archivo sigue seleccionado; vuelve a intentarlo.|Qhawariyqa anchatam unaychan. Kipuqa akllasqallaraqmi kachkan; yapamanta ruray.
Se interrumpió la conexión con el servidor durante el análisis. El archivo sigue seleccionado; verifica que el backend esté encendido y vuelve a intentarlo.|Qhawariypiqa aypaqman tinkuy p'itikurqan. Kipuqa akllasqallaraqmi kachkan; backend llamk'asqanta qhaway hinaspa yapamanta ruray.
No se pudo analizar el archivo original.|Qallariy kiputa mana qhawariyta atikurqanchu.
Análisis cancelado. El archivo sigue seleccionado y puedes volver a analizarlo.|Qhawariy sayachisqa. Kipuqa akllasqallaraqmi kachkan, yapamanta qhawariyta atinki.
Adjunta un archivo original para crear la plantilla.|Ñawpaq ruwasqata ruranaykipaq qallariy kiputa yapay.
Confirma visualmente la ubicación de cada campo señalado antes de publicar.|Manaraq lluqsichkaspa, sapa chimpusqa pampapa maypi kasqanta qhawaspa chiqaqchay.
Las claves de los campos no pueden repetirse.|Pampakunapa riqsichiqnin mana kutipakunmanchu.
Plantilla actualizada.|Ñawpaq ruwasqa musuqchasqa.
Plantilla guardada con su archivo original.|Ñawpaq ruwasqa qallariy kipunwan waqaychasqa.
La referencia se subió, pero no se pudo actualizar la lista.|Yanapaq kipuqa wicharichisqañam, ichaqa sinrita mana musuqchayta atikurqanchu.
Archivo de referencia guardado.|Yanapaq kipu waqaychasqa.
No se pudo guardar la referencia.|Yanapaq kiputa mana waqaychayta atikurqanchu.
Tipo de documento creado.|Qillqa laya ruwasqa.
Tipo actualizado.|Laya musuqchasqa.
Estado de plantilla actualizado.|Ñawpaq ruwasqapa kaynin musuqchasqa.
Plantilla retirada de la biblioteca. Puedes reactivarla desde Administración.|Ñawpaq ruwasqa qillqa huñumanta hurqusqa. Kamachinapa kitimanta yapamanta llamk'achiyta atinki.
Rol de usuario actualizado.|Ruwaqpa ruwaynin musuqchasqa.
Estado de usuario actualizado.|Ruwaqpa kaynin musuqchasqa.
Actualizando datos...|Willaykunata musuqchachkan...
plantillas de administración|kamachinapaq ñawpaq ruwasqakuna
Retirar de la biblioteca|Qillqa huñumanta hurquy
Borrar|Pichay
Aún no tienes plantillas|Manaraq ñawpaq ruwasqaykikuna kanchu
tipos de documento|qillqa layakuna
Acción|Ruway
Aún no hay tipos de documento|Manaraq qillqa layakuna kanchu
usuarios|ruwaqkuna
Correo|Chaski
No hay usuarios|Mana ruwaqkuna kanchu
Borrar plantilla|Ñawpaq ruwasqata pichay
¿Quieres retirar|¿Hurquyta munankichu
de la biblioteca? Se desactivará, pero los documentos existentes no se borrarán y podrás reactivarla desde Administración.|qillqa huñumanta? Sayachisqam kanqa, ichaqa kaq qillqakuna mana pichasqachu kanqa; Kamachinapa kitimanta yapamanta llamk'achiyta atinki.
Retirando...|Hurquchkan...
Sí, retirar plantilla|Arí, ñawpaq ruwasqata hurquy
Cargando plantilla|Ñawpaq ruwasqata apamuchkan
No se pudo abrir la plantilla|Ñawpaq ruwasqata mana kichayta atikurqanchu
Nombre *|Suti *
Tipo *|Laya *
Archivo original de plantilla (DOCX, PDF o imagen) *|Ñawpaq ruwasqapa qallariy kipun (DOCX, PDF utaq rikch'a) *
(no configurado)|(mana wakichisqa)
Eliminar campo {value0}|{value0} pampata pichay
Tipo de dato|Willaypa layan
Significado del campo|Pampapa niynin
Ubicación editable (coordenadas normalizadas 0–1000)|Allichana kiti (0–1000 nisqaman tupusqa maypi kay)
___________ o {nombre_cliente}|___________ utaq {nombre_cliente}
El texto ancla debe aparecer exactamente una vez en el archivo original.|Tupachiq qillqaqa qallariy kipupi huk kutillam rikurinman.
Cargando referencias de la plantilla...|Ñawpaq ruwasqapa yanapaq kipunkunata apamuchkan...
referencias de la plantilla|ñawpaq ruwasqapa yanapaq kipunkuna
Guardando...|Waqaychachkan...
Escribe los datos o cambios que necesitas...|Munasqayki willaykunata utaq tikraykunata qillqay...
Mensaje al asistente|Yanapaqman willakuy
Archivos adjuntos|Yapasqa kipukuna
Quitar {value0}|{value0} nisqata hurquy
Quitar archivo|Kiputa hurquy
Subiendo archivo...|Kiputa wicharichichkan...
Datos e instrucciones para el asistente|Yanapaqpaq willaykuna hinaspa kamachiykuna
Escuchando...|Uyarichkan...
Agregar archivos|Kipukunata yapay
Agregar archivos (PDF, Word, texto o imágenes)|Kipukunata yapay (PDF, Word, qillqa utaq rikch'akuna)
Detener dictado|Rimaspa qillqachiyta sayachiy
Dictar mensaje|Willakuyta rimaspa qillqachiy
Hasta 3 archivos · 12 MB en total|3 kipukama · llapanpi 12 MB
Ocultar menú lateral|Waqta akllanakunata pakay
Mostrar menú lateral|Waqta akllanakunata rikuchiy
Menú lateral|Waqta akllanakuna
Principal|Hatun
Cerrar sesión|Yaykusqaykita wisq'ay
Contraseña actualizada. Inicia sesión con tu nueva contraseña.|Yaykuna k'anchay musuqchasqa. Musuq yaykuna k'anchayniykiwan yaykuy.
Información sobre Documenta IA|Documenta IA-manta willay
Ideas claras.|Sut'i yuyaykuna.
✓ Guardado automáticamente|✓ Kikinmanta waqaychasqa
Conectando con Google...|Google-man tinkuchkan...
Continuar con Google|Google-wan qatipay
o continúa con tu correo|utaq chaskiyniykiwan qatipay
Comprobando enlace de verificación...|Chiqaqchana tinkita qhawachkan...
Reintentar verificación|Chiqaqchayta yapamanta ruray
nombre@correo.com|suti@chaski.com
Encontré la plantilla “{value0}”. Creando tu borrador...|“{value0}” ñawpaq ruwasqata tarirqani. Qallariy qillqaykita rurachkan...
Borrador creado. Completa los datos de la plantilla.|Qallariy qillqa ruwasqa. Ñawpaq ruwasqapa willayninkunata hunt'apay.
No pude completar esa solicitud. Puedes intentarlo de nuevo o revisar la configuración del servicio.|Chay mañakuyta mana hunt'ayta atirqanichu. Yapamanta ruray utaq yanapakuypa wakichiyninta qhaway.
Tu navegador no admite reconocimiento de voz. Usa Chrome o Edge o escribe el mensaje.|Purichiqniykiqa rimayta mana riqsinchu. Chrome utaq Edge nisqata llamk'achiy, utaq willakuyta qillqay.
Permite el acceso al micrófono para dictar tu mensaje.|Willakuyta rimaspa qillqachinaykipaq rimay jap'iqta llamk'achiyta saqiy.
No se detectó voz. Inténtalo de nuevo.|Mana rimayta tariqanchu. Yapamanta ruray.
No se pudo reconocer la voz: {value0}|Rimayta mana riqsiyta atikurqanchu: {value0}
No se pudo iniciar el micrófono.|Rimay jap'iqta mana qallarichiyta atikurqanchu.
Conversa, dicta instrucciones y encuentra la plantilla adecuada sin buscarla manualmente.|Rimanakuy, kamachiykunata rimay, hinaspa allin ñawpaq ruwasqata tariy, mana makiykiwan maskhaspa.
Asistente de documentos|Qillqakuna yanapaq
Mensaje|Willakuy
Escribe una instrucción o menciona el tipo de documento que necesitas...|Kamachiyta qillqay utaq munasqayki qillqa layata rimay...
Detener y enviar dictado|Rimaspa qillqasqata sayachiy hinaspa apachiy
Dictar mensaje por voz|Rimaywan willakuyta qillqachiy
Al detener el dictado, el texto reconocido se envía al chat.|Rimaspa qillqachiyta sayachispaqa, riqsisqa qillqa rimanakuyman apachikun.
Enviando...|Apachichkan...
Enviar|Apachiy
Los documentos creados desde el chat empiezan como borradores. Revisa y completa sus campos antes de guardarlos.|Rimanakuymanta ruwasqa qillqakunaqa qallariy qillqahina qallarin. Manaraq waqaychaspa, pampankunata qhaway hinaspa hunt'apay.
No se pudieron cargar los documentos.|Qillqakunata mana apamuyta atikurqanchu.
No se pudieron cargar las plantillas.|Ñawpaq ruwasqakunata mana apamuyta atikurqanchu.
Dashboard|Hatun qhawana
Abrir chat|Rimanakuyta kichay
Actualizando plantillas...|Ñawpaq ruwasqakunata musuqchachkan...
plantillas populares|aswan llamk'achisqa ñawpaq ruwasqakuna
Usar plantilla →|Ñawpaq ruwasqata llamk'achiy →
Actualizando|Musuqchachkan
documentos recientes|qhipa qillqakuna
Abrir|Kichay
Historial de conversación|Rimanakuypa ñawpaq ruwayninkuna
¿Cómo puedo ayudarte?|¿Imaynata yanapaykiman?
Consulta {value0}|{value0} tapukuy
Preparando respuesta...|Kutichiyta wakichichkan...
Reintentar consulta|Tapukuyta yapamanta apachiy
Documento eliminado definitivamente|Qillqa wiñaypaq pichasqa
Se {value0} {value1} de {value2} {value3}.|{value2} {value3} ukhupi {value1} {value0}.
{value0} Algunos no se pudieron procesar. {value1}|{value0} Wakinkunata mana rurayta atikurqanchu. {value1}
Vuelve a intentarlo.|Yapamanta ruray.
{value0} Quedó pendiente limpiar algunos archivos asociados. Revisa el almacenamiento.|{value0} Wakin tinkisqa kipukunata pichay puchurqan. Waqaychana kitita qhaway.
Actualizando documentos...|Qillqakunata musuqchachkan...
archivados|waqayman churasqakuna
Eliminar todos los documentos archivados|Llapan waqayman churasqa qillqakunata pichay
Archivar todos los borradores|Llapan qallariy qillqakunata waqayman churay
Eliminar todo|Llapanta pichay
Archivar todo|Llapanta waqayman churay
Borrar definitivamente|Wiñaypaq pichay
Borrar definitivamente {value0}|{value0} nisqata wiñaypaq pichay
borradores|qallariy qillqakuna
Borrar documento definitivamente|Qillqata wiñaypaq pichay
¿Quieres borrar|¿Pichayta munankichu
? Se eliminarán el documento, sus versiones y archivos asociados. Esta acción no se puede deshacer.|? Qillqa, ñawpaq kaqninkuna hinaspa tinkisqa kipunkuna pichasqam kanqa. Kay ruwayqa mana kutichiy atiychu.
Borrando...|Pichachkan...
Sí, borrar definitivamente|Arí, wiñaypaq pichay
? No se eliminará definitivamente y podrás restaurarlo más adelante.|? Mana wiñaypaqchu pichakunqa, qhipaman kutichiyta atinki.
Eliminar todos los archivados|Llapan waqayman churasqakunata pichay
¿Estás seguro de que quieres eliminar todo?|¿Llapanta pichayta munasqaykimanta chiqaqchu kanki?
¿Estás seguro de que quieres archivar todo?|¿Llapanta waqayman churayta munasqaykimanta chiqaqchu kanki?
Se {value0} definitivamente {value1} {value2}, sus versiones y archivos asociados. Esta acción no se puede deshacer.|{value1} {value2}, ñawpaq kaqninkuna hinaspa tinkisqa kipunkunapas wiñaypaq {value0}. Kay ruwayqa mana kutichiy atiychu.
Se {value0} {value1} {value2}. Podrás restaurarlos desde Archivados.|{value1} {value2} {value0}. Waqayman churasqakunamanta kutichiyta atinki.
Incluye todas las páginas, aunque hayas realizado una búsqueda.|Maskhasqayki kaptinpas llapan rap'ikunatam hap'in.
Eliminando|Pichachkan
Archivando|Waqayman churachkan
de|manta
No|Mana
No se pudieron cargar los archivos.|Kipukunata mana apamuyta atikurqanchu.
No se pudo cargar el historial.|Ñawpaq ruwaykunata mana apamuyta atikurqanchu.
No se pudo cargar el documento.|Qillqata mana apamuyta atikurqanchu.
Se deshizo el último cambio conversacional.|Rimanakuypa qhipa tikraynin kutichisqa.
No se pudo deshacer el cambio.|Tikrayta mana kutichiyta atikurqanchu.
Cancelado|Sayachisqa
Se actualizó el documento.|Qillqa musuqchasqa.
El cambio se aplicó, pero no se pudo registrar el consumo de tokens.|Tikrayqa ruwasqañam, ichaqa token llamk'achisqata mana waqaychayta atikurqanchu.
Se detuvo la consulta. Puedes volver a enviarla cuando quieras.|Tapukuy sayachisqa. Munasqayki pachapi yapamanta apachiyta atinki.
Tu navegador no admite reconocimiento de voz. Usa Chrome o Edge.|Purichiqniykiqa rimayta mana riqsinchu. Chrome utaq Edge nisqata llamk'achiy.
Escuchando... habla ahora.|Uyarichkan... kunan rimay.
Permite el acceso al micrófono para usar la voz.|Rimayta llamk'achinaykipaq rimay jap'iqman yaykuyta saqiy.
No se detectó ninguna voz. Inténtalo de nuevo.|Ima rimaypas mana tarisqachu. Yapamanta ruray.
No se pudo reconocer la voz:|Rimayta mana riqsiyta atikurqanchu:
Nombre y descripción actualizados.|Suti hinaspa riqsichiy musuqchasqa.
Espera a que terminen de cargar los archivos adjuntos.|Yapasqa kipukuna apamusqa tukukunankama suyay.
Detén el dictado antes de adjuntar archivos.|Manaraq kipukunata yapaspa, rimaspa qillqachiyta sayachiy.
Puedes adjuntar hasta 3 archivos. Quita uno antes de agregar otro.|3 kipukamatam yapayta atinki. Hukta yapayta munaspaqa hukta hurquy.
Cada archivo debe pesar hasta 8 MB.|Sapa kipuqa 8 MB nisqakamallam kanman.
Adjunta PDF, DOCX, TXT o imágenes PNG, JPEG y WEBP.|PDF, DOCX, TXT utaq PNG, JPEG, WEBP rikch'akunata yapay.
Los archivos adjuntos no pueden superar 12 MB en total.|Yapasqa kipukunaqa llapanpi 12 MB nisqamanta ama aswan hatunchu kachun.
Archivo adjuntado al asistente.|Yanapaqman kipu yapasqa.
Archivos adjuntados al asistente.|Yanapaqman kipukuna yapasqa.
Archivo quitado del asistente.|Yanapaqmanta kipu hurqusqa.
Versión restaurada al borrador. Confirma con Guardar versión.|Ñawpaq kaq qallariy qillqaman kutichisqa. Kaqta waqaychay nisqawan chiqaqchay.
Nombre del documento|Qillqapa sutin
Datos y versiones|Willaykuna hinaspa ñawpaq kaqkuna
Esta plantilla no tiene contenido base configurado. El PDF/DOCX original se guarda como referencia y no se inserta automáticamente en la hoja; un administrador debe completar “Contenido base de la plantilla”.|Kay ñawpaq ruwasqaqa mana qallariy qillqayuqchu. Qallariy PDF/DOCX yanapaqhinam waqaychakun, mana kikinmantachu rap'iman churan; kamachiqmi “Ñawpaq ruwasqapa qallariy qillqan” nisqata hunt'apanan.
Chat del documento|Qillqapa rimanakuynin
Detener respuesta|Kutichiyta sayachiy
Escribe tu consulta o pide un cambio...|Tapukuyniykita qillqay utaq tikrayta mañakuy...
Datos y versiones del documento|Qillqapa willayninkuna hinaspa ñawpaq kaqninkuna
Herramientas del documento|Qillqapa llamk'anankuna
Datos|Willaykuna
La plantilla está guardada sin campos predefinidos. Indica abajo qué datos quieres rellenar; se identificarán sus ubicaciones al utilizarlos.|Ñawpaq ruwasqaqa mana wakichisqa pampakunawan waqaychasqam. Uraypi mayqin willaykunata hunt'apayta munasqaykita niy; llamk'achispaqa maypi kasqankuna tarikunqa.
Edita este párrafo directamente en la hoja para conservar tus cambios manuales.|Makiykiwan tikrasqaykita waqaychanaykipaq kay qillqa t'aqata rap'illapi allichay.
Adjunta PDF, Word, texto o imágenes. Hasta 3 archivos y 12 MB en total.|PDF, Word, qillqa utaq rikch'akunata yapay. 3 kipukama, llapanpi 12 MB.
Actualizando archivos...|Kipukunata musuqchachkan...
Cargando archivos de referencia...|Yanapaq kipukunata apamuchkan...
Sin archivos de referencia|Mana yanapaq kipukunayuq
archivos de referencia|yanapaq kipukuna
Actualizando versiones...|Ñawpaq kaqkunata musuqchachkan...
Cargando historial de versiones...|Ñawpaq kaqkunapa ruwayninkunata apamuchkan...
Todavía no hay versiones|Manaraq ñawpaq kaqkuna kanchu
versiones|ñawpaq kaqkuna
Versión|Ñawpaq kaq
Guarda una versión antes de descargar el documento.|Manaraq qillqata uraykachispa, huk kaqta waqaychay.
No se pudo establecer tu sesión. Vuelve a iniciar sesión.|Yaykusqaykita mana takyachiyta atikurqanchu. Yapamanta yaykuy.
No se pudo completar el acceso con Google. Vuelve a intentarlo.|Google-wan yaykuyta mana hunt'ayta atikurqanchu. Yapamanta ruray.
No pudimos completar el acceso|Yaykuyta mana hunt'ayta atirqaykuchu
Completando tu acceso con Google|Google-wan yaykuyniykita hunt'achkan
Estableciendo tu sesión segura...|Waqaychasqa yaykuyniykita takyachichkan...
Ir a la página {value0}|{value0} rap'iman riy
Mostrando|Rikuchichkan
Paginación de {value0}|{value0} rap'ikunapi rakisqa
Código verificado. Ahora puedes elegir tu nueva contraseña.|Chimpu chiqaqchasqa. Kunan musuq yaykuna k'anchayniykita akllayta atinki.
Usa al menos 10 caracteres y un máximo de 72 bytes. Reduce los emojis si la contraseña es muy larga.|10 qillqa chimpumanta 72 byte nisqakamam llamk'achiy. Yaykuna k'anchay ancha suni kaptinqa, rikch'a chimpukunata pisiyachiy.
Ingresa tu correo de respaldo previamente verificado para recibir un código de seis dígitos.|Suqta yupayniyuq chimputa chaskinaykipaq, ñawpaq chiqaqchasqa kutichina chaskiyniykita churay.
VERIFICA TU IDENTIDAD|PIM KASQAYKITA CHIQAQCHAY
Ingresa el código|Chimputa churay
Revisa la bandeja de entrada y la carpeta de spam de tu correo de respaldo.|Kutichina chaskiyniykipa chaskisqa huñunta hinaspa mana munasqa chaskikuna huñunta qhaway.
Crea una nueva contraseña|Musuq yaykuna k'anchayta ruway
ACCESO RECUPERADO|YAYKUY KUTICHISQA
Contraseña actualizada|Yaykuna k'anchay musuqchasqa
Ya puedes iniciar sesión con tu nueva contraseña.|Kunanqa musuq yaykuna k'anchayniykiwan yaykuyta atinkiñam.
Recuperación de contraseña|Yaykuna k'anchayta kutichiy
Correo de respaldo|Kutichina chaski
respaldo@correo.com|kutichina@chaski.com
Puedes solicitar otro código en {value0}|{value0} pachasqa huk chimputa mañakuyta atinki
Enviar código|Chimputa apachiy
Código de seis dígitos|Suqta yupayniyuq chimpu
Dígito {value0} del código|Chimpupa {value0} yupaynin
El código vence en {value0}. Máximo 3 intentos.|Chimpuqa {value0} pachasqa tukukun. 3 kutikamalla rurayta atinki.
El código ha expirado. Solicita uno nuevo.|Chimpupa pachan tukukunñam. Musuqta mañakuy.
Verificando...|Chiqaqchachkan...
Verificar código|Chimputa chiqaqchay
Reenviar código en {value0}|{value0} pachasqa chimputa yapamanta apachiy
Reenviar código|Chimputa yapamanta apachiy
Usar otro correo de respaldo|Huk kutichina chaskita llamk'achiy
Confirma la nueva contraseña|Musuq yaykuna k'anchayta chiqaqchay
Ocultar|Pakay
Mostrar|Rikuchiy
Autorización válida por {value0}.|Saqisqa yaykuyqa {value0} pacham allin.
La autorización expiró. Solicita un nuevo código.|Saqisqa yaykuypa pachan tukukunñam. Musuq chimputa mañakuy.
Actualizando...|Musuqchachkan...
Guardar nueva contraseña|Musuq yaykuna k'anchayta waqaychay
Solicitar un nuevo código|Musuq chimputa mañakuy
Se cerraron las sesiones anteriores. Te llevaremos al inicio de sesión en unos segundos.|Ñawpaq yaykuykuna wisq'asqañam. Pisi segundopi yaykuna kitiman pusasqayku.
El osito de Documenta IA|Documenta IA-pa ukumarin
Osito 3D de Documenta IA. Puedes girarlo arrastrando o con las teclas de dirección.|Documenta IA-pa 3D ukumarin. Aysaspa utaq ñan chimpuyuq ñit'inakunawan muyuchiyta atinki.
Cargando al osito...|Ukumarita apamuchkan...
No se pudo cargar el osito en este momento.|Kunanqa ukumarita mana apamuyta atikurqanchu.
Volver a intentar|Yapamanta ruray
Escribe aquí tu documento o genera un borrador con IA...|Kaypi qillqaykita qillqay utaq IA-wan qallariy qillqata ruway...
El cambio se aplicó, pero no se pudo guardar en este dispositivo:|Tikrayqa ruwasqañam, ichaqa kay llamk'anapi mana waqaychayta atikurqanchu:
No se pudieron guardar las preferencias multimodales:|Rikuy, uyariy hinaspa khatatiy akllasqakunata mana waqaychayta atikurqanchu:
Inicia sesión nuevamente para cargar la foto de perfil.|Riqsichiq rikch'ata apamunaykipaq yapamanta yaykuy.
No se pudo cargar la foto de perfil.|Riqsichiq rikch'ata mana apamuyta atikurqanchu.
La foto de perfil recibida está vacía.|Chaskisqa riqsichiq rikch'aqa ch'usaqmi.
Enviamos un enlace de verificación al correo de respaldo.|Kutichina chaskiman chiqaqchana tinkita apachirqayku.
Cargando foto de perfil...|Riqsichiq rikch'ata apamuchkan...
Subiendo foto...|Rikch'ata wicharichichkan...
. Agrega un correo distinto que controles. Debes verificarlo antes de usarlo para recuperar tu contraseña.|. Kamachisqayki huk chaskita yapay. Yaykuna k'anchayta kutichinapaq llamk'achinaykipaq ñawpaqta chiqaqchay.
otro@correo.com|huk@chaski.com
Confirma tu contraseña actual|Kunan yaykuna k'anchayniykita chiqaqchay
Ocultar contraseña de confirmación|Chiqaqchana yaykuna k'anchayta pakay
Mostrar contraseña de confirmación|Chiqaqchana yaykuna k'anchayta rikuchiy
Reenviar en {value0} s|{value0} s pachasqa yapamanta apachiy
Correo de respaldo actual verificado|Kunan kutichina chaski chiqaqchasqa
Todavía no configuraste un correo de respaldo.|Manaraq kutichina chaskita wakichirqankichu.
{value0} por ciento|Sapa pachakpi {value0}
Señal de {value0} activada.|{value0} unanchan llamk'achisqa.
No se pudo cargar el documento en el editor.|Qillqata mana allichanaman apamuyta atikurqanchu.
Editor de la plantilla|Ñawpaq ruwasqapa allichanan
Escritura activada|Qillqay llamk'achisqa
Activar escritura|Qillqayta llamk'achiy
Zoom|Hatunyachiy
Zoom del documento|Qillqata hatunyachiy
Ajustar al ancho|Kinrayman tupachiy
Cargando documento...|Qillqata apamuchkan...
Procesando cambios...|Tikraykunata rurachkan...
Los datos se guardan automáticamente|Willaykuna kikinmanta waqaychakun
Formato del párrafo|Qillqa t'aqapa rikch'aynin
Fuente|Qillqa laya
Tipo de letra|Qillqa chimpupa layan
Letra original|Qallariy qillqa chimpu
Tamaño|Sayay
Tamaño de letra|Qillqa chimpupa sayaynin
Original|Qallariy kaq
Estilo de letra|Qillqa chimpupa rikch'aynin
Negrita|Rakhu qillqa
Cursiva|Wiksu qillqa
Subrayado|Uray siq'isqa
Alineación del párrafo|Qillqa t'aqapa siq'in
Haz clic en un párrafo para escribir y cambiar su formato, o selecciona varios párrafos. Los cambios se guardan automáticamente.|Huk qillqa t'aqapi ñit'iy, qillqanaykipaq hinaspa rikch'ayninta tikranaykipaq, utaq achka t'aqakunata akllay. Tikraykuna kikinmanta waqaychakun.
Sin completar|Mana hunt'asqa
Este párrafo tiene cambios manuales. Continúa editándolo directamente en la hoja.|Kay qillqa t'aqaqa makiwan tikrasqayuqmi. Rap'illapi allichayta qatipay.
Editar {value0}|{value0} nisqata allichay
Documento de plantilla|Ñawpaq ruwasqapa qillqan
No se pudieron cargar los tipos de documento.|Qillqa layakunata mana apamuyta atikurqanchu.
No se pudo cargar el filtro de tipos.|Laya suysunata mana apamuyta atikurqanchu.
plantillas|ñawpaq ruwasqakuna
El archivo Word se cargará en el editor al guardar la plantilla.|Ñawpaq ruwasqata waqaychaspaqa Word kipu allichanaman apamukunqa.
Archivo original de plantilla (DOC, DOCX, PDF o imagen)|Ñawpaq ruwasqapa qallariy kipun (DOC, DOCX, PDF utaq rikch'a)
Puedes guardar el original ahora. Los campos se identificarán cuando rellenes el documento; analizar aquí es opcional. Desde Google Docs, descarga el documento como Microsoft Word (.docx) para cargarlo aquí.|Qallariy kiputa kunan waqaychayta atinki. Qillqata hunt'apaspaqa pampakuna riqsikunqa; kaypi qhawariyqa munasqaykimanhina. Google Docs nisqamanta Microsoft Word (.docx) layapi qillqata uraykachiy, kaypi wicharichinaykipaq.
El análisis no es necesario para guardar la plantilla.|Ñawpaq ruwasqata waqaychanaykipaq mana qhawariychu munakun.
Analizar campos (opcional)|Pampakunata qhawariy (munasqaykimanhina)
Cancelar análisis|Qhawariyta sayachiy
Campos a rellenar|Hunt'apana pampakuna
Revisé los campos y sus ubicaciones; puedo guardar esta plantilla.|Pampakunata hinaspa maypi kasqankunata qhawariniñam; kay ñawpaq ruwasqata waqaychayta atini.
Agregar campo (opcional)|Pampata yapay (munasqaykimanhina)
No se pudo cargar la información.|Willayta mana apamuyta atikurqanchu.
Cargando el panel principal...|Hatun qhawanata apamuchkan...
Cargando plantillas...|Ñawpaq ruwasqakunata apamuchkan...
Cargando|Apamuchkan
Cargando formulario...|Hunt'apana pampata apamuchkan...
Acceso con Google · Documenta IA|Google-wan yaykuy · Documenta IA
Documenta IA — ir al inicio|Documenta IA — qallariyman riy
Abrir navegación|Purina akllanakunata kichay
Crear cuenta para usar contrato de alquiler|Wasi mañakuypa rimanakuyninta llamk'achinaykipaq yupayta ruway
Crear cuenta para usar carta de renuncia|Saqina qillqata llamk'achinaykipaq yupayta ruway
Crear cuenta para usar solicitud administrativa|Kamachinapa mañakuyninta llamk'achinaykipaq yupayta ruway
centro de ayuda|yanapana kiti
Activar navegación por voz|Rimaywan puriyta llamk'achiy
Escuchando. Pulsa para detener|Uyarichkan. Sayachinaykipaq ñit'iy
Comando no reconocido. Prueba: inicio, chat, plantillas, documentos o configuración.|Kamachiy mana riqsisqa. Qallariy, rimanakuy, ñawpaq ruwasqakuna, qillqakuna utaq wakichiy nisqata rimay.
No se pudo iniciar la voz. Activa el micrófono e inténtalo de nuevo|Rimayta mana qallarichiyta atikurqanchu. Rimay jap'iqta llamk'achiy hinaspa yapamanta ruray
Idioma y accesibilidad|Simi hinaspa llapanpaq yaykuy
Idioma de la aplicación|Llamk'anapa simin
análisis de plantillas|ñawpaq ruwasqakunata qhawariy
Límite interno de {value0} para {value1}: quedan {value2} solicitudes esta hora y {value3} en 24 horas.{value4}|{value0} nisqapa ukhupi sayaynin, {value1} ruwaypaq: kay horapi {value2} mañakuykuna, 24 horapi {value3} mañakuykuna puchun.{value4}
Próxima liberación: {value0} (hora local).|Qatiq kachariy: {value0} (kay kitipa horan).
No se pudo completar la solicitud.|Mañakuyta mana hunt'ayta atikurqanchu.
El asistente no está disponible por el momento. Inténtalo más tarde.|Yanapaq mana kunan llamk'ayta atinchu. Qhipaman yapamanta mañakuy.
Debes iniciar sesión para continuar|Qatipanaykipaq yaykunayki
No se pudo contactar con el servidor. Verifica tu conexión e inténtalo de nuevo.|Aypaqman mana tinkuyta atikurqanchu. Tinkuyniykita qhaway hinaspa yapamanta ruray.
Error HTTP {value0}|HTTP {value0} pantay
El servidor tardó demasiado en responder. Inténtalo de nuevo.|Aypaqqa kutichinapaq anchatam unaychan. Yapamanta ruray.
Inicia sesión para descargar|Uraykachinaykipaq yaykuy
No se pudo descargar|Mana uraykachiyta atikurqanchu
Inicia sesión para continuar|Qatipanaykipaq yaykuy
No se pudo generar la vista previa|Ñawpaq qhawariyta mana rurayta atikurqanchu
Se canceló el acceso con Google. Puedes volver a intentarlo.|Google-wan yaykuy sayachisqa. Yapamanta rurayta atinki.
La solicitud de Google es inválida o ha expirado. Vuelve a intentarlo.|Google mañakuyqa mana allinchu utaq pachan tukukunñam. Yapamanta ruray.
No se pudo verificar la respuesta de Google. Vuelve a intentarlo.|Google kutichiyninta mana chiqaqchayta atikurqanchu. Yapamanta ruray.
Ese correo ya tiene una cuenta en Documenta IA. Ingresa con su contraseña. Por seguridad no vinculamos cuentas automáticamente.|Chay chaskiqa Documenta IA-pi yupayniyuqñam. Yaykuna k'anchayninwan yaykuy. Waqaychasqa kanaykipaq mana kikinmantachu yupaykunata tinkichiyku.
Google debe confirmar que tu correo está verificado para continuar.|Qatipanaykipaq Google chaskiyniykipa chiqaqchasqa kasqanta niynin.
Tu cuenta no está activa. Contacta con la administración.|Yupayniyki mana llamk'achisqachu. Kamachiqkunawan rimay.
El acceso con Google no está configurado correctamente. Puedes ingresar con correo y contraseña.|Google-wan yaykuyqa mana allin wakichisqachu. Chaski hinaspa yaykuna k'anchaywan yaykuyta atinki.
No se pudo completar el acceso con Google. Inténtalo más tarde o usa tu correo y contraseña.|Google-wan yaykuyta mana hunt'ayta atikurqanchu. Qhipaman ruray utaq chaskiyniykiwan hinaspa yaykuna k'anchayniykiwan yaykuy.
Las preferencias solo se pueden guardar en el navegador.|Akllasqakunaqa purichiqlapim waqaychakuyta atin.
Estado multimodal desconocido: {value0}|Rikuy, uyariy hinaspa khatatiypa mana riqsisqa kaynin: {value0}
No se pudo guardar el idioma en este dispositivo.|Kay llamk'anapi simita mana waqaychayta atikurqanchu.
eliminó|pichasqa
eliminaron|pichasqakuna
archivó|waqayman churasqa
archivaron|waqayman churasqakuna
eliminará|pichakunqa
eliminarán|pichakunqaku
archivará|waqayman churakunqa
archivarán|waqayman churakunqaku
documento archivado|waqayman churasqa qillqa
documentos archivados|waqayman churasqa qillqakuna
generación|qillqa paqarichiy
edición conversacional|rimanakuspa allichay
solicitudes|mañakuykuna
Abrir {value0}|{value0} nisqata kichay
{value0} resultados|{value0} tarisqakuna
— resultados|— tarisqakuna
Ocultar {value0}|{value0} nisqata pakay
Mostrar {value0}|{value0} nisqata rikuchiy
contraseña|yaykuna k'anchay
contraseña actual|kunan yaykuna k'anchay
nueva contraseña|musuq yaykuna k'anchay
confirmación de contraseña|yaykuna k'anchay chiqaqchay
confirmación de nueva contraseña|musuq yaykuna k'anchay chiqaqchay
Se requiere completar este campo.|Kay pampata hunt'apay.
Introduce un correo electrónico válido.|Allin chaski tiyayta churay.
Revisa el formato de este campo.|Kay pampapa qillqayninta qhaway.
El valor está fuera del intervalo permitido.|Churasqaykiqa saqisqa sayaymanta lluqsin.
El texto no tiene la longitud permitida.|Qillqaqa mana saqisqa suniyuqchu.
Selecciona una opción.|Hukta akllay.
Español|Kastilla simi
Quechua|Runasimi
{value0} ene. {value1}|{value0} Qhapaq raymi {value1}
{value0} feb. {value1}|{value0} Hatun puquy {value1}
{value0} mar. {value1}|{value0} Pawqar waray {value1}
{value0} abr. {value1}|{value0} Ayriway {value1}
{value0} may. {value1}|{value0} Aymuray {value1}
{value0} jun. {value1}|{value0} Inti raymi {value1}
{value0} jul. {value1}|{value0} Anta sitwa {value1}
{value0} ago. {value1}|{value0} Qhapaq sitwa {value1}
{value0} set. {value1}|{value0} Unu raymi {value1}
{value0} sept. {value1}|{value0} Unu raymi {value1}
{value0} oct. {value1}|{value0} Quya raymi {value1}
{value0} nov. {value1}|{value0} Ayamarq'a {value1}
{value0} dic. {value1}|{value0} Qhapaq inti raymi {value1}
`;
const root = new URL('../src/i18n/', import.meta.url);
const es = JSON.parse(fs.readFileSync(new URL('es.json', root), 'utf8'));
const qu = JSON.parse(fs.readFileSync(new URL('qu.json', root), 'utf8'));
const normalize = value => value.trim().replace(/\s+/g, ' ').replace(/…/g, '...');
let count = 0;
for (const line of (additions + fs.readFileSync(new URL('servidor-i18n.txt', import.meta.url), 'utf8')).trim().split('\n')) {
  const [source, target] = line.trim().split('|');
  if (!source || !target) throw new Error(line);
  let key = Object.keys(es).find(key => normalize(es[key]) === normalize(source));
  if (!key) {
    const words = source.normalize('NFD').replace(/[\u0300-\u036f]/g, '').match(/[a-zA-Z0-9]+/g).slice(0, 8);
    const stem = 'ui' + words.map(word => word[0].toUpperCase() + word.slice(1)).join('');
    key = stem;
    for (let index = 2; es[key]; index++) key = stem + index;
    es[key] = source; count++;
  }
  qu[key] = target;
}
qu.templateWidth = 'Kinray'; qu.templateHeight = 'Sayay';
qu.contract = 'RIMANAKUY'; qu.letter = 'CHASKI QILLQA';
qu.email = 'Chaski tiyay';
qu.visualAccessibilityHelp = "Pantallapa k'anchayninta hinaspa llant'u t'aqayninta sapankamanta akllay.";
qu.dayMode = 'Punchaw rikhuriy'; qu.nightMode = 'Tuta rikhuriy';
qu.independentContrast = "Sapallan llant'u t'aqay";
qu.standardContrast = "Sapa kuti llant'u t'aqay";
qu.whiteHighContrast = "Yuraq hatun llant'u t'aqay";
qu.blackHighContrast = "Yana hatun llant'u t'aqay";
qu.contrastIndependentHint = "Llant'u t'aqay akllayqa mana punchaw/tuta rikhuriy akllasqaykita tikranchu.";
qu.rentalContract = 'Wasi mañakuypa rimanakuynin';
qu.resignationLetter = "Llamk'ay saqina qillqa";
qu.rememberMe = "Kay llamk'anapi yuyariway";
qu.templateOutputFormatMismatch = 'Akllasqa layaqa mana ñawpaq ruwasqapa qallariy layanhinachu.';
for (const key of Object.keys(qu)) {
  qu[key] = qu[key].replace(/\bcorreo/gi, match => match[0] === 'C' ? 'Chaski' : 'chaski')
    .replace(/\barchivo/gi, match => match[0] === 'A' ? 'Kipu' : 'kipu')
    .replace(/\bplantillas/gi, match => match[0] === 'P' ? 'Ñawpaq ruwasqakuna' : 'ñawpaq ruwasqakuna')
    .replace(/\bplantilla(?!Id)/gi, match => match[0] === 'P' ? 'Ñawpaq ruwasqa' : 'ñawpaq ruwasqa')
    .replace(/\bseñal/gi, match => match[0] === 'S' ? 'Unancha' : 'unancha')
    .replace(/\bcontrato/gi, match => match[0] === 'C' ? 'Rimanakuy' : 'rimanakuy')
    .replace(/\bcarta/gi, match => match[0] === 'C' ? 'Chaski qillqa' : 'chaski qillqa')
    .replace(/\bcuenta/gi, match => match[0] === 'C' ? 'Yupay' : 'yupay')
    .replace(/\bdiseño/gi, match => match[0] === 'D' ? "Rikch'ay" : "rikch'ay");
}
qu.uiIndicaPlantillaIdODocumentoId = 'plantillaId utaq documentoId riqsichiqta churay';
// Context-specific FAQ heading remains split across two lines.
for (const source of ['Revisión', 'Vista previa del archivo original', 'Gemini generó un borrador para revisar.']) {
  const keys = Object.keys(es).filter(key => es[key] === source);
  keys.forEach(key => { qu[key] = qu[keys[0]]; });
}
for (const [name, data] of [['es', es], ['qu', qu]]) fs.writeFileSync(new URL(name + '.json', root), JSON.stringify(data, null, 2) + '\n');
console.log({ added: count, total: Object.keys(es).length });
