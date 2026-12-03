# Protección de datos - implementación y verificación (Chile, diciembre de 2026)

## Alcance jurídico
- La política del sitio se redactó para la Ley 19.628 actualmente vigente.
- La reforma de la Ley 21.719 entra en vigor el 15-10-2027 por la Ley 21.855.
- Este documento describe configuración y pruebas técnicas, NO certifica por sí mismo cumplimiento jurídico.
- La versión de consentimiento del formulario es 1.1. **Archivar antes de publicar la versión 1.0** que regía al obtener consentimientos anteriores.

## Flujo y ubicación de los datos
1. `contacto.html` recoge nombre, correo, mensaje y otros campos opcionales. La autorización principal es obligatoria y el consentimiento para comunicaciones comerciales es opcional.
2. `php/enviar.php` valida autorización, campos requeridos y correo; valida el honeypot `sitio_web`.
3. Los datos completos del mensaje se envían por correo a `contacto@comercialamerika.cl`.
4. Un registro JSONL de fecha, versión, nombre, correo y consentimiento se guarda en `registro_consentimientos/consentimientos-AAAA.jsonl`, FUERA de la carpeta pública. El envío se detiene y muestra error si no puede registrarse el consentimiento.
5. El registro no es la única copia de los datos: **el buzón de correo, copias de seguridad, exportaciones y reenvíos deben gestionarse por separado**.

## Ruta privada, permisos y protección
- Verificar en cPanel / hosting real que `dirname($_SERVER['DOCUMENT_ROOT']) . '/registro_consentimientos'` resuelve FUERA de `public_html` y no es accesible por HTTP. La instalación en Vercel u otro alojamiento estático no ejecuta `php/enviar.php` sin un servidor PHP independiente.
- El proceso intenta crear el directorio con modo 0700 y los archivos de registro con 0600, sujeto a permisos/umask reales del hosting. La carpeta existente podría necesitar ajuste manual.
- Revisar usuarios con acceso al buzón, hosting y copias de seguridad; contraseñas, MFA y baja de usuarios.
- La IP no se agrega al archivo de consentimiento (opción `$guardar_ip = false`), pero el servidor puede conservar IP en otros registros técnicos: consultar política del proveedor.
- No exponer el archivo de limpieza como URL; la tarea rechaza peticiones web y debe ejecutarse únicamente en CLI.

## Conservación y eliminación
**Propuesta operativa que debe aprobar el responsable:**
- Registros de consentimiento JSONL: **24 meses** desde cada registro, con purga periódica por cron. No es un plazo legal obligatorio universal. Debe adaptarse a obligaciones concretas y a la necesidad de prueba.
- Correos de consultas sin relación comercial activa: proponer revisión y eliminación tras **12 meses** de inactividad; los relacionados con contratos, obligaciones legales o controversias requieren una política de conservación separada.
- Resguardos: definir expiración y gestionar solicitudes de datos también en respaldos cuando sea posible; documentar excepciones.
- Cuando se ejerza un derecho de acceso/rectificación/eliminación/bloqueo, verificar identidad con datos mínimos, identificar copia(s) en JSONL, buzón y backups y registrar resultado de la gestión. No eliminar indiscriminadamente registros necesarios para obligaciones legales.

### Configurar cron (NO realizado automáticamente)
1. Confirmar ruta real privada (p.ej. `/home/usuario/registro_consentimientos`) y permisos.
2. Configurar variable `AMERIKA_CONSENT_DIR` con ruta absoluta al directorio de registros (no un URL).
3. Copiar `php/depurar_consentimientos.php` a una carpeta de scripts de mantenimiento privada (fuera de `public_html`) o mantener el archivo bajo su comprobación obligatoria `PHP_SAPI === 'cli'`.
4. Probar manualmente en CLI sobre **datos ficticios y copias de prueba**:
   `AMERIKA_CONSENT_DIR=/ruta/privada/de/prueba php /ruta/del/script/depurar_consentimientos.php`
5. Revisar conteos y archivos antes/después, incluyendo registros antiguos, recientes y malformados. Hacer respaldo cifrado de prueba.
6. Programar cron mensual (día 1) si el responsable aprueba 24 meses:
   `0 3 1 * * AMERIKA_CONSENT_DIR=/ruta/privada php /ruta/script/depurar_consentimientos.php`
7. Alertar al responsable cuando la tarea salga con error; no registrar contenido personal en logs.

**Importante:** si el cron no está configurado, **no existe eliminación automática**, incluso aunque el script esté versionado.

## Pruebas previas a publicar
- [ ] Enviar formulario de prueba válido y comprobar correo, JSONL y versión 1.1.
- [ ] Enviar sin consentimiento: debe rechazarse sin correo ni registro.
- [ ] Enviar con comunicaciones comerciales desmarcadas: registrar false.
- [ ] Enviar con honeypot relleno: el sistema debe ignorar la solicitud y no enviar ni almacenar datos.
- [ ] Simular falta de permiso de escritura al registro: el sistema no debe enviar correo y debe mostrar error.
- [ ] Confirmar que no se puede descargar el archivo JSONL desde Internet.
- [ ] Probar derechos de acceso, rectificación, eliminación y bloqueo con datos de prueba; verificar también el buzón.
- [ ] Probar selector de idioma ES, EN y PT en `privacidad.html` y `contacto.html`, y verificar el modal.
- [ ] Comprobar la gestión de cookies y que la medición no se cargue antes de su consentimiento.
- [ ] Revisar el proveedor de hosting y correo, sus acuerdos y la localización de los datos.
- [ ] Verificar los procedimientos reales de conservación y respaldo.
- [ ] Obtener revisión jurídica del texto y aprobación de plazos por el responsable.

## Fuentes normativas
- Ley 19.628: https://www.bcn.cl/leychile/navegar?idNorma=141599&idVersion=2026-12-01
- Ley 21.855: https://www.bcn.cl/leychile/navegar?idNorma=1230520

Estado: implementación técnica preparada en PR; requiere despliegue, configuración real, pruebas y aprobación para declararla completada.
