
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const acorn = require('acorn');

const ROOT = path.resolve(__dirname, '..');
const SOURCE = path.join(ROOT, 'js', 'main.js');

const LANGUAGES = ['es', 'en', 'pt'];
const APPLY = process.argv.includes('--apply');

function parsear(codigo) {
    return acorn.parse(codigo, {
        ecmaVersion: 'latest',
        sourceType: 'script',
        locations: true
    });
}

function buscarDiccionario(nodo) {

    if (!nodo || typeof nodo !== 'object') {
        return null;
    }

    if (
        nodo.type === 'VariableDeclarator' &&
        nodo.id?.name === 'translations' &&
        nodo.init?.type === 'ObjectExpression'
    ) {
        return nodo.init;
    }

    for (const valor of Object.values(nodo)) {

        if (Array.isArray(valor)) {

            for (const elemento of valor) {
                const resultado = buscarDiccionario(elemento);
                if (resultado) return resultado;
            }

        } else if (valor && typeof valor === 'object') {

            const resultado = buscarDiccionario(valor);
            if (resultado) return resultado;
        }
    }

    return null;
}

function obtenerClave(propiedad) {

    if (
        propiedad.type !== 'Property' ||
        propiedad.computed ||
        propiedad.kind !== 'init' ||
        propiedad.method ||
        propiedad.shorthand
    ) {
        throw new Error(
            'Propiedad no compatible en el diccionario.'
        );
    }

    return propiedad.key.type === 'Identifier'
        ? propiedad.key.name
        : String(propiedad.key.value);
}

function obtenerValor(nodo) {

    if (
        nodo.type === 'Literal' &&
        typeof nodo.value === 'string'
    ) {
        return nodo.value;
    }

    if (
        nodo.type === 'TemplateLiteral' &&
        nodo.expressions.length === 0
    ) {
        return nodo.quasis
            .map(q => q.value.cooked)
            .join('');
    }

    if (
        nodo.type === 'BinaryExpression' &&
        nodo.operator === '+'
    ) {
        return obtenerValor(nodo.left) +
               obtenerValor(nodo.right);
    }

    throw new Error(
        `Valor no compatible en linea ${nodo.loc.start.line}`
    );
}

function analizar(codigo) {

    const ast = parsear(codigo);
    const diccionario = buscarDiccionario(ast);

    if (!diccionario) {
        throw new Error(
            'No se encontro el diccionario translations.'
        );
    }

    const traducciones = Object.create(null);
    const duplicadas = [];
    const eliminaciones = [];

    for (const idioma of LANGUAGES) {

        const coincidencias = diccionario.properties.filter(
            p => obtenerClave(p) === idioma
        );

        if (
            coincidencias.length !== 1 ||
            coincidencias[0].value.type !== 'ObjectExpression'
        ) {
            throw new Error(
                `Diccionario invalido: ${idioma}`
            );
        }

        const propiedades = coincidencias[0].value.properties;
        const grupos = new Map();

        traducciones[idioma] = Object.create(null);

        for (const propiedad of propiedades) {

            const clave = obtenerClave(propiedad);
            const valor = obtenerValor(propiedad.value);

            if (!grupos.has(clave)) {
                grupos.set(clave, []);
            }

            grupos.get(clave).push({
                propiedad,
                valor
            });

            // JavaScript conserva la ultima declaracion.
            traducciones[idioma][clave] = valor;
        }

        for (const [clave, entradas] of grupos) {

            if (entradas.length < 2) continue;

            const ultima = entradas.at(-1);

            for (const entrada of entradas.slice(0, -1)) {

                duplicadas.push({
                    idioma: idioma.toUpperCase(),
                    clave,
                    lineaEliminar:
                        entrada.propiedad.loc.start.line,
                    lineaConservar:
                        ultima.propiedad.loc.start.line,
                    valoresIguales:
                        entrada.valor === ultima.valor
                });

                let inicio = entrada.propiedad.start;
                let fin = entrada.propiedad.end;

                // Eliminar la propiedad y su coma posterior.
                // Si hay comentarios intermedios, detenerse
                // para evitar borrar contenido accidentalmente.

                const separador = codigo
                    .slice(fin)
                    .match(/^\s*,/);

                if (!separador) {
                    throw new Error(
                        `Separador no reconocido: ${idioma}:${clave}`
                    );
                }

                fin += separador[0].length;

                eliminaciones.push({
                    inicio,
                    fin
                });
            }
        }
    }

    return {
        traducciones,
        duplicadas,
        eliminaciones
    };
}

function auditar(traducciones) {

    const clavesBase = Object.keys(traducciones.es);
    const resultados = [];

    for (const idioma of LANGUAGES) {

        const diccionario = traducciones[idioma];
        const claves = Object.keys(diccionario);

        const faltantes = clavesBase.filter(
            clave => !Object.hasOwn(diccionario, clave)
        );

        const adicionales = claves.filter(
            clave => !Object.hasOwn(traducciones.es, clave)
        );

        const vacias = claves.filter(
            clave => !diccionario[clave].trim()
        );

        resultados.push({
            idioma: idioma.toUpperCase(),
            total: claves.length,
            faltantes,
            adicionales,
            vacias
        });
    }

    return resultados;
}

try {

    const codigo = fs.readFileSync(SOURCE, 'utf8');
    const original = analizar(codigo);

    console.log('\n========================================');
    console.log('SANEAMIENTO DE TRADUCCIONES - AMERIKA');
    console.log('========================================\n');

    console.log(
        `Modo: ${APPLY ? 'CORRECCION' : 'AUDITORIA'}`
    );

    console.log(
        `Duplicaciones: ${original.duplicadas.length}\n`
    );

    if (original.duplicadas.length) {
        console.table(original.duplicadas);
    }

    let corregido = codigo;

    // Eliminar desde el final hacia el inicio
    // para conservar las posiciones del codigo.

    const eliminaciones = [
        ...original.eliminaciones
    ].sort((a, b) => b.inicio - a.inicio);

    for (const cambio of eliminaciones) {

        corregido =
            corregido.slice(0, cambio.inicio) +
            corregido.slice(cambio.fin);
    }

    // Validar nuevamente la sintaxis y los diccionarios.

    const final = analizar(corregido);

    assert.equal(
        final.duplicadas.length,
        0,
        'Todavia existen claves duplicadas.'
    );

    assert.deepStrictEqual(
        original.traducciones,
        final.traducciones,
        'Los valores efectivos han cambiado.'
    );

    console.log('\nVALIDACIONES DE SEGURIDAD');
    console.log('OK | Sintaxis JavaScript');
    console.log('OK | Sin duplicaciones en codigo propuesto');
    console.log('OK | Traducciones efectivas conservadas');

    const resultados = auditar(final.traducciones);

    console.log('\nESTADO DE LOS DICCIONARIOS\n');

    console.table(
        resultados.map(r => ({
            idioma: r.idioma,
            claves: r.total,
            faltantes: r.faltantes.length,
            adicionales: r.adicionales.length,
            vacias: r.vacias.length
        }))
    );

    for (const resultado of resultados) {

        for (const clave of resultado.faltantes) {
            console.log(
                `FALTANTE | ${resultado.idioma} | ${clave}`
            );
        }

        for (const clave of resultado.adicionales) {
            console.log(
                `ADICIONAL | ${resultado.idioma} | ${clave}`
            );
        }

        for (const clave of resultado.vacias) {
            console.log(
                `VACIA | ${resultado.idioma} | ${clave}`
            );
        }
    }

    if (APPLY && corregido !== codigo) {

        const fecha = new Date()
            .toISOString()
            .replace(/[:.]/g, '-');

        const carpetaBackup = path.join(
            ROOT,
            'backups'
        );

        fs.mkdirSync(carpetaBackup, {
            recursive: true
        });

        const backup = path.join(
            carpetaBackup,
            `main-${fecha}.js.bak`
        );

        fs.copyFileSync(SOURCE, backup);

        fs.writeFileSync(
            SOURCE,
            corregido,
            'utf8'
        );

        console.log('\nARCHIVO CORREGIDO');
        console.log(`Backup: ${backup}`);
        console.log(`Archivo: ${SOURCE}`);

    } else if (APPLY) {

        console.log('\nNo hay duplicaciones que corregir.');

    } else {

        console.log('\nMODO AUDITORIA: main.js no modificado.');
        console.log('Usar --apply para aplicar la correccion.');
    }

    const informe = {
        fecha: new Date().toISOString(),
        modo: APPLY ? 'correccion' : 'auditoria',
        duplicaciones: original.duplicadas,
        diccionarios: resultados,
        valoresConservados: true,
        sintaxisValida: true
    };

    const rutaInforme = path.join(
        __dirname,
        'informe_traducciones.json'
    );

    fs.writeFileSync(
        rutaInforme,
        JSON.stringify(informe, null, 2) + '\n',
        'utf8'
    );

    console.log(`\nInforme: ${rutaInforme}`);
    console.log('\nPROCESO COMPLETADO');

} catch (error) {

    console.error('\nERROR:', error.message);
    process.exitCode = 1;
}
