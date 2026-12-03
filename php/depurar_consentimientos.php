<?php
/**
 * Depuracion de consentimientos. Solo CLI (cron); NUNCA invocar desde web.
 * Configurar en cPanel: php /ruta/privada/depurar_consentimientos.php
 * El registro compartido con enviar.php debe quedar FUERA de public_html.
 * Retencion interna propuesta: 24 meses (no es un plazo impuesto por ley).
 */
if (PHP_SAPI !== 'cli') { http_response_code(404); exit; }
date_default_timezone_set('America/Santiago');
$carpeta = getenv('AMERIKA_CONSENT_DIR');
// Ejecucion segura: la ruta privada DEBE configurarse explicitamente en cron.
if (!$carpeta || !is_dir($carpeta) || realpath($carpeta) === false) {
    fwrite(STDERR, "Defina AMERIKA_CONSENT_DIR con ruta absoluta privada\\n");
    exit(1);
}
$meses = 24;
if (!is_dir($carpeta) || !is_writable($carpeta)) { fwrite(STDERR, "Directorio no disponible\n"); exit(1); }
$lock = fopen($carpeta . '/consentimientos.lock', 'c');
if (!$lock || !flock($lock, LOCK_EX)) { fwrite(STDERR, "No se pudo bloquear registro\n"); exit(1); }
$limite = (new DateTimeImmutable('now', new DateTimeZone('America/Santiago')))->modify("-{$meses} months");
$archivos = glob($carpeta . '/consentimientos-????.jsonl') ?: [];
$total = 0; $eliminados = 0; $errores = 0;
foreach ($archivos as $archivo) {
    if (!preg_match('/^consentimientos-[0-9]{4}\.jsonl$/', basename($archivo)) || is_link($archivo)) continue;
    $entrada = fopen($archivo, 'rb');
    if (!$entrada) { $errores++; continue; }
    $temporal = tempnam($carpeta, '.purga-');
    if ($temporal === false) { fclose($entrada); $errores++; continue; }
    chmod($temporal, 0600);
    $salida = fopen($temporal, 'wb');
    if (!$salida) { fclose($entrada); unlink($temporal); $errores++; continue; }
    $borradosArchivo = 0; $valido = true;
    while (($linea = fgets($entrada)) !== false) {
        $total++;
        $item = json_decode($linea, true);
        $fecha = null;
        if (is_array($item) && isset($item['fecha_hora']) && is_string($item['fecha_hora'])) {
            try { $fecha = new DateTimeImmutable($item['fecha_hora']); } catch (Exception $e) { }
        }
        // Conserva registros malformados: requieren revision manual, no borrado ciego.
        if ($fecha !== null && $fecha < $limite) { $borradosArchivo++; continue; }
        if (fwrite($salida, $linea) !== strlen($linea)) { $valido = false; break; }
    }
    if (!feof($entrada)) $valido = false;
    fclose($entrada);
    if (!fflush($salida)) $valido = false;
    fclose($salida);
    if ($valido && rename($temporal, $archivo)) {
        chmod($archivo, 0600);
        $eliminados += $borradosArchivo;
    } else { @unlink($temporal); $errores++; }
}
flock($lock, LOCK_UN);
fclose($lock);
echo "Registros revisados: {$total}; eliminados: {$eliminados}; errores: {$errores}\n";
exit($errores ? 1 : 0);
