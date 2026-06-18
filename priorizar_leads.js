// Codigo diseñado para el nodo 'Code' de n8n.
// En n8n, el script recibe un array de objetos en la variable global 'items'.
// Debe procesar cada item y retornar el listado modificado.

// Lista de dominios de correo personal comunes para detectar emails no corporativos
const dominiosPersonales = [
    'gmail.com',
    'yahoo.com',
    'hotmail.com',
    'outlook.com',
    'live.com',
    'icloud.com'
];

// Mapeamos los elementos recibidos de forma asincrona o secuencial
return items.map(item => {
    // Obtenemos los datos del lead de forma segura de body (si viene de webhook) o de la raiz
    const datos = item.json.body || item.json;
    
    const nombreOriginal = datos.nombre || '';
    const email = datos.email || '';
    const tamanoEmpresa = parseInt(datos.tamano_empresa) || 1;
    const telefono = datos.telefono || '';
    
    // 1. Limpieza y Normalizacion: Capitalizar Nombre y Apellidos (ej: 'john doe' -> 'John Doe')
    const nombreNormalizado = nombreOriginal
        .toLowerCase()
        .split(' ')
        .map(palabra => palabra.charAt(0).toUpperCase() + palabra.slice(1))
        .join(' ');

    // 2. Extraer el dominio del correo electronico
    const partesEmail = email.split('@');
    const dominio = partesEmail.length === 2 ? partesEmail[1].toLowerCase() : '';

    // 3. Determinar si el correo es corporativo o personal
    const esPersonal = dominiosPersonales.includes(dominio);
    const tipoEmail = esPersonal ? 'personal' : 'corporativo';

    // 4. Calculo de Puntuacion de Prioridad (Lead Scoring)
    let score = 0;

    // Sumar puntos por tamaño de empresa (B2B Value)
    if (tamanoEmpresa > 500) {
        score += 3;
    } else if (tamanoEmpresa > 100) {
        score += 2;
    } else if (tamanoEmpresa > 10) {
        score += 1;
    }

    // Sumar puntos si es un correo corporativo
    if (!esPersonal) {
        score += 2;
    }

    // Clasificar prioridad según la puntuacion final
    let prioridad = 'baja';
    if (score >= 4) {
        prioridad = 'alta';
    } else if (score >= 2) {
        prioridad = 'media';
    }

    // Retornamos el objeto JSON enriquecido y aplanado con las nuevas propiedades en la raiz
    return {
        json: {
            nombre: nombreNormalizado,
            email: email,
            telefono: telefono,
            tamano_empresa: tamanoEmpresa,
            dominio: dominio,
            tipo_email: tipoEmail,
            score_prioridad: score,
            prioridad: prioridad
        }
    };
});
