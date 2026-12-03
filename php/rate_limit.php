<?php

function permitirEnvio($carpetaPrivada, $maximo = 5, $ventana = 600)
{
    $secreto = getenv('AMERIKA_RATE_SECRET');

    if (!$secreto || strlen($secreto) < 32) {
        error_log("AMERIKA: falta configurar RATE_SECRET.");
        return false;
    }

    $ip = $_SERVER['REMOTE_ADDR'] ?? 'desconocida';
    $clave = hash_hmac('sha256', $ip, $secreto);

    $carpeta = $carpetaPrivada . '/rate_limit';

    if (!is_dir($carpeta) &&
        !@mkdir($carpeta, 0700, true) &&
        !is_dir($carpeta)) {
        return false;
    }

    // Limpieza ocasional de registros antiguos.
    if (random_int(1, 100) === 1) {
        limpiarRateLimit($carpeta);
    }
    $archivo = $carpeta . '/' . $clave . '.json';
    $fp = @fopen($archivo, 'c+');

    if (!$fp) {
        return false;
    }

    @chmod($archivo, 0600);

    if (!flock($fp, LOCK_EX)) {
        fclose($fp);
        return false;
    }

    $ahora = time();
    $contenido = stream_get_contents($fp);
    $registros = json_decode($contenido, true);

    if (!is_array($registros)) {
        $registros = [];
    }

    $registros = array_values(array_filter(
        $registros,
        function ($fecha) use ($ahora, $ventana) {
            return is_int($fecha) &&
                   $fecha > ($ahora - $ventana);
        }
    ));

    $permitido = false;

    if (count($registros) < $maximo) {
        $registros[] = $ahora;
        $datos = json_encode($registros);

        rewind($fp);

        $permitido = ftruncate($fp, 0) &&
                     fwrite($fp, $datos) === strlen($datos) &&
                     fflush($fp);
    }

    flock($fp, LOCK_UN);
    fclose($fp);

    return $permitido;
}


function limpiarRateLimit($carpeta)
{
    $archivos = glob($carpeta . '/*.json') ?: [];
    $limite = time() - 86400;

    foreach ($archivos as $archivo) {
        if (is_link($archivo)) {
            continue;
        }

        $fp = @fopen($archivo, 'r+');

        if (!$fp) {
            continue;
        }

        if (flock($fp, LOCK_EX | LOCK_NB)) {
            $estado = fstat($fp);

            if ($estado && $estado['mtime'] < $limite) {
                rewind($fp);
                ftruncate($fp, 0);
                fflush($fp);
            }

            flock($fp, LOCK_UN);
        }

        fclose($fp);
    }
}
