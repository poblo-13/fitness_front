
const API_ENTRENAMIENTOS = '/api/entrenamientos'

export async function obtenerEntrenamientos() {
    const respuesta = await fetch(API_ENTRENAMIENTOS)

    if (!respuesta.ok) {
        throw new Error('No fue posible cargar los entrenamientos.')
    }

    const datos = await respuesta.json()

    if (!Array.isArray(datos)) {
        throw new Error('El servicio devolvió un formato incorrecto.')
    }

    return datos
}
