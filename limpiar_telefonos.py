import re

def normalizar_telefono(telefono_sucio, codigo_pais_defecto="34"):
    """
    Normaliza una cadena de texto de telefono al formato estandar internacional E.164.
    Ejemplos:
    - '91 123 45 67' -> '+34911234567' (asumiendo España por defecto)
    - '+34 (91) 123-4567' -> '+34911234567'
    - '600 111 222' -> '+34600111222'
    """
    if not telefono_sucio:
        return ""

    # Convertimos a string y eliminamos espacios en los extremos
    telefono = str(telefono_sucio).strip()

    # Comprobamos si tiene el signo '+' al inicio para conservar el prefijo internacional
    tiene_prefijo_mas = telefono.startswith('+')

    # Eliminamos cualquier caracter que no sea un digito numerico
    digitos = re.sub(r'\D', '', telefono)

    if not digitos:
        return ""

    # Si la cadena original tenia un '+', le concatenamos los digitos limpios directamente
    if tiene_prefijo_mas:
        return f"+{digitos}"
    
    # Si la cadena no tenia '+' pero ya empieza con el prefijo del pais (ej: '34' para España),
    # comprobamos la longitud estandar. Para España, un movil/fijo limpio tiene 9 digitos.
    # Si tiene 11 digitos y empieza con 34, asumimos que ya incluye el prefijo del pais.
    if len(digitos) == 11 and digitos.startswith(codigo_pais_defecto):
        return f"+{digitos}"
        
    # En caso de no tener prefijo (ej: '600111222'), le inyectamos el prefijo por defecto
    return f"+{codigo_pais_defecto}{digitos}"

# ==========================================================================
# Codigo de ejecucion adaptado para el nodo 'Code' de n8n (Modo Python)
# En n8n, el input se recibe en la variable global 'items'.
# ==========================================================================
# NOTA: En n8n, se espera una estructura de retorno de lista de diccionarios.
if 'items' in locals() or 'items' in globals():
    resultados = []
    for item in items:
        # Obtenemos los datos del lead en formato diccionario
        datos = item.get("json", {})
        
        telefono_original = datos.get("telefono", "")
        telefono_limpio = normalizar_telefono(telefono_original)
        
        # Clonamos el diccionario original y actualizamos el telefono
        nuevos_datos = datos.copy()
        nuevos_datos["telefono"] = telefono_limpio
        
        resultados.append({"json": nuevos_datos})
    
    # Asignamos el retorno al motor de n8n
    return_value = resultados
else:
    # Codigo de prueba local si ejecutamos el archivo directamente desde consola
    telefonos_prueba = [
        "91 123 45 67",
        "+34 (91) 123-4567",
        "600 111 222",
        "  +54 9 11 1234-5678  ",
        "no-tengo-telefono"
    ]
    
    print("Prueba de normalizacion de telefonos:")
    for tel in telefonos_prueba:
        print(f"Original: '{tel}' -> Normalizado: '{normalizar_telefono(tel)}'")
