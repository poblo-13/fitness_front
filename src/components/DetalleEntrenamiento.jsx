
import { useState } from 'react'
import { useQuery } from '@apollo/client/react'
import { OBTENER_ENTRENAMIENTO } from '../graphql/consultas'
import { useProgreso } from '../context/useProgreso'

function DetalleEntrenamiento({ id }) {
    const [registrado, setRegistrado] = useState(false)
    const [confirmando, setConfirmando] = useState(false)
    const { registrarEntrenamiento } = useProgreso()

    const { loading, error, data } = useQuery(
        OBTENER_ENTRENAMIENTO,
        {
            variables: { id },
            skip: !id,
        }
    )

    if (!id) return null

    if (loading) {
        return <p role="status">Cargando detalles...</p>
    }

    if (error) {
        return <p role="alert">Error al cargar los detalles.</p>
    }

    const entrenamiento = data?.entrenamiento

    if (!entrenamiento) {
        return <p>Entrenamiento no encontrado.</p>
    }

    const ejercicios = entrenamiento.ejercicios ?? []

    function completarEntrenamiento() {
        if (registrado) return

        registrarEntrenamiento(entrenamiento)
        setRegistrado(true)
        setConfirmando(false)
    }

    return (
        <section
            className="detalle-entrenamiento"
            aria-labelledby="titulo-detalle"
        >
            <header className="detalle-encabezado">
                <div>
                    <span className="detalle-categoria">
                        {entrenamiento.categoria}
                    </span>

                    <h3 id="titulo-detalle">
                        {entrenamiento.titulo}
                    </h3>

                    <div className="detalle-informacion">
                        <span>
                            Duración: {entrenamiento.duracion} min
                        </span>
                        <span>
                            Calorías: {entrenamiento.calorias} kcal
                        </span>
                    </div>
                </div>
            </header>

            <h4 className="detalle-subtitulo">
                Ejercicios
            </h4>

            {ejercicios.length === 0 ? (
                <p>No hay ejercicios disponibles.</p>
            ) : (
                <ul className="detalle-ejercicios">
                    {ejercicios.map((ejercicio) => (
                        <li
                            className="detalle-ejercicio"
                            key={ejercicio.nombre}
                        >
                            <strong>{ejercicio.nombre}</strong>

                            <span>
                                {ejercicio.series} series ×{' '}
                                {ejercicio.repeticiones} rep.
                            </span>

                            {ejercicio.descripcion && (
                                <p className="descripcion-ejercicio">
                                    {ejercicio.descripcion}
                                </p>
                            )}
                        </li>
                    ))}
                </ul>
            )}

            {confirmando && !registrado ? (
                <div className="detalle-confirmacion">
                    <p>¿Terminaste este entrenamiento?</p>

                    <div className="detalle-confirmacion-acciones">
                        <button
                            type="button"
                            className="detalle-registrar"
                            onClick={completarEntrenamiento}
                        >
                            Sí, registrar
                        </button>

                        <button
                            type="button"
                            className="detalle-cancelar"
                            onClick={() => setConfirmando(false)}
                        >
                            Cancelar
                        </button>
                    </div>
                </div>
            ) : (
                <button
                    type="button"
                    className="detalle-registrar"
                    onClick={() => setConfirmando(true)}
                    disabled={registrado}
                >
                    {registrado
                        ? 'Entrenamiento registrado'
                        : 'Marcar como completado'}
                </button>
            )}
        </section>
    )
}

export default DetalleEntrenamiento
