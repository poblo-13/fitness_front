
import { useEffect, useState } from 'react'
import { ProgresoContext } from './contextoProgreso'

const CLAVE_ALMACENAMIENTO = 'fittrack_progreso'

export function ProgresoProvider({ children }) {
    const [historial, setHistorial] = useState(() => {
        try {
            const datosGuardados = localStorage.getItem(CLAVE_ALMACENAMIENTO)

            if (!datosGuardados) return []

            const datos = JSON.parse(datosGuardados)

            return Array.isArray(datos) ? datos : []
        } catch {
            return []
        }
    })

    useEffect(() => {
        try {
            localStorage.setItem(
                CLAVE_ALMACENAMIENTO,
                JSON.stringify(historial)
            )
        } catch (error) {
            console.warn('No se pudo guardar el progreso:', error)
        }
    }, [historial])

    function registrarEntrenamiento(entrenamiento) {
        const nuevoRegistro = {
            id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
            entrenamientoId: entrenamiento.id,
            titulo: entrenamiento.titulo,
            duracion: entrenamiento.duracion,
            calorias: entrenamiento.calorias,
            fecha: new Date().toISOString()
        }

        setHistorial((anterior) => [
            nuevoRegistro,
            ...anterior
        ])
    }

    return (
        <ProgresoContext.Provider
            value={{
                historial,
                registrarEntrenamiento
            }}
        >
            {children}
        </ProgresoContext.Provider>
    )
}
