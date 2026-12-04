
const fs = require('node:fs');
const path = require('node:path');
const acorn = require('acorn');

const ROOT = path.resolve(__dirname, '..');

const SOURCE = path.join(ROOT, 'js', 'main.js');

const OUTPUT = path.join(
    __dirname,
    'translations.json'
);

const LANGUAGES = ['es', 'en', 'pt'];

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

const duplicadas = [];

function convertirNodo(nodo) {

    if (nodo.type === 'Literal') {
        return nodo.value;
    }

    if (nodo.type === 'ObjectExpression') {

        const objeto = Object.create(null);

        for (const propiedad of nodo.properties) {

            if (
                propiedad.type !== 'Property' ||
                propiedad.computed ||
                propiedad.kind !== 'init'
            ) {
                throw new Error(
                    'Propiedad no compatible en el diccionario.'
                );
            }

            const clave =
                propiedad.key.type === 'Identifier'
                    ? propiedad.key.name
                    : String(propiedad.key.value);

            if (Object.hasOwn(objeto, clave)) {
                throw new Error(
                    `Clave duplicada: ${clave}`
                );
            }

            objeto[clave] = convertirNodo(
                propiedad.value
            );
        }

        return objeto;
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
        const izquierda = convertirNodo(nodo.left);
        const derecha = convertirNodo(nodo.right);

        if (
            typeof izquierda === 'string' &&
            typeof derecha === 'string'
        ) {
            return izquierda + derecha;
        }
    }

    throw new Error(
        `Tipo de nodo no compatible: ${nodo.type}`
    );
}

try {

    const codigo = fs.readFileSync(SOURCE, 'utf8');

    const ast = acorn.parse(codigo, {
        ecmaVersion: 'latest',
        sourceType: 'script'
    });

    const nodo = buscarDiccionario(ast);

    if (!nodo) {
        throw new Error(
            'No se encontro el diccionario translations.'
        );
    }

    const traducciones = convertirNodo(nodo);

    for (const idioma of LANGUAGES) {

        if (!traducciones[idioma]) {
            throw new Error(
                `Idioma no encontrado: ${idioma}`
            );
        }

        for (const [clave, valor] of Object.entries(
            traducciones[idioma]
        )) {
            if (typeof valor !== 'string') {
                throw new Error(
                    `Traduccion invalida: ${idioma}:${clave}`
                );
            }
        }
    }

    const clavesBase = Object.keys(traducciones.es);

    console.log('\n========================================');
    console.log('EXPORTACION DE TRADUCCIONES - AMERIKA');
    console.log('========================================\n');

    let incidencias = 0;

    for (const idioma of LANGUAGES) {

        const claves = Object.keys(
            traducciones[idioma]
        );

        const faltantes = clavesBase.filter(
            clave => !Object.hasOwn(
                traducciones[idioma], clave
            )
        );

        const adicionales = claves.filter(
            clave => !Object.hasOwn(
                traducciones.es, clave
            )
        );

        const vacias = claves.filter(
            clave => !traducciones[idioma][clave].trim()
        );

        incidencias +=
            faltantes.length +
            adicionales.length +
            vacias.length;

        console.log(
            `${idioma.toUpperCase()} | ` +
            `${claves.length} claves | ` +
            `${faltantes.length} faltantes | ` +
            `${adicionales.length} adicionales | ` +
            `${vacias.length} vacias`
        );

        for (const clave of faltantes) {
            console.log(`  FALTANTE: ${clave}`);
        }

        for (const clave of adicionales) {
            console.log(`  ADICIONAL: ${clave}`);
        }

        for (const clave of vacias) {
            console.log(`  VACIA: ${clave}`);
        }
    }

    if (incidencias > 0) {
        throw new Error(
            'Revisar incidencias antes de exportar.'
        );
    }

    fs.writeFileSync(
        OUTPUT,
        JSON.stringify(traducciones, null, 2) + '\n',
        'utf8'
    );

    console.log('\nArchivo generado correctamente:');
    console.log(OUTPUT);
    console.log('\nEXPORTACION COMPLETADA');

} catch (error) {

    console.error('\nERROR:', error.message);

    process.exitCode = 1;
}
