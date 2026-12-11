
import { useEffect, useState } from 'react'
import { obtenerEntrenamientos } from '../services/entrenamientosApi'
import DetalleEntrenamiento from './DetalleEntrenamiento'

function ListaEntrenamientos() {
    const [entrenamientos, setEntrenamientos] = useState([])
    const [cargando, setCargando] = useState(true)
    const [error, setError] = useState('')
    const [entrenamientoSeleccionado, setEntrenamientoSeleccionado] = useState(null)

    useEffect(() => {
        let activo = true

        obtenerEntrenamientos()
            .then((datos) => {
                if (activo) {
                    setEntrenamientos(datos)
                }
            })
            .catch((error) => {
                if (activo) {
                    setError(error.message)
                }
            })
            .finally(() => {
                if (activo) {
                    setCargando(false)
                }
            })

        return () => {
            activo = false
        }
    }, [])

    if (cargando) {
        return <p role="status">Cargando entrenamientos...</p>
    }

    if (error) {
        return <p role="alert">{error}</p>
    }

    if (entrenamientos.length === 0) {
        return <p>No hay entrenamientos disponibles.</p>
    }

    return (
        <div className="lista-entrenamientos">
            {entrenamientos.map((entrenamiento) => (
                <article
                    className="tarjeta-entrenamiento"
                    key={entrenamiento.id}
                >
                    <h3>{entrenamiento.titulo}</h3>
                    <p>Categoría: {entrenamiento.categoria}</p>
                    <p>Duración: {entrenamiento.duracion} minutos</p>

                    <button
                        type="button"
                        onClick={() =>
                            setEntrenamientoSeleccionado((actual) =>
                                actual === entrenamiento.id
                                    ? null
                                    : entrenamiento.id
                            )
                        }
                    >
                        {entrenamientoSeleccionado === entrenamiento.id
                            ? 'Cerrar detalles'
                            : 'Ver detalles'}
                    </button>
                </article>
            ))}

            {entrenamientoSeleccionado && (
                <DetalleEntrenamiento
                    key={entrenamientoSeleccionado}
                    id={entrenamientoSeleccionado}
                />
            )}
        </div>
    )
}

export default ListaEntrenamientos
