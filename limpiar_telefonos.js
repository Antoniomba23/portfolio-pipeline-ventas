// Funcion para normalizar numeros de telefono al formato internacional E.164
function normalizarTelefono(telefonoSucio, codigoPaisDefecto = "34") {
    if (!telefonoSucio) {
        return "";
    }

    // Convertimos a cadena y limpiamos espacios extremos
    let telefono = String(telefonoSucio).trim();

    // Comprobamos si tiene el prefijo '+' inicial
    const tienePrefijoMas = telefono.startsWith('+');

    // Eliminamos cualquier caracter que no sea un digito numerico (regex equivalente a \D en Python)
    const digitos = telefono.replace(/[^\d]/g, '');

    if (!digitos) {
        return "";
    }

    // Si ya tenia '+', concatenamos los digitos limpios
    if (tienePrefijoMas) {
        return `+${digitos}`;
    }

    // Si tiene 11 digitos y empieza con el codigo por defecto, asumimos que ya lo incluye
    if (digitos.length === 11 && digitos.startsWith(codigoPaisDefecto)) {
        return `+${digitos}`;
    }

    // En caso contrario, inyectamos el prefijo del pais por defecto
    return `+${codigoPaisDefecto}${digitos}`;
}

// Adaptacion para el nodo 'Code' de n8n (Modo JavaScript)
if (typeof items !== 'undefined') {
    return items.map(item => {
        const datos = item.json;
        const telefonoOriginal = datos.telefono || "";
        const telefonoLimpio = normalizarTelefono(telefonoOriginal);

        return {
            json: {
                ...datos,
                telefono: telefonoLimpio
            }
        };
    });
} else {
    // Codigo de prueba local en Node.js si se ejecuta directamente con 'node limpiar_telefonos.js'
    const telefonosPrueba = [
        "91 123 45 67",
        "+34 (91) 123-4567",
        "600 111 222",
        "  +54 9 11 1234-5678  ",
        "no-tengo-telefono"
    ];

    console.log("Prueba de normalizacion de telefonos en JavaScript:");
    telefonosPrueba.forEach(tel => {
        console.log(`Original: '${tel}' -> Normalizado: '${normalizarTelefono(tel)}'`);
    });
}
