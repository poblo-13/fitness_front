
import { useQuery } from '@apollo/client/react'
import { OBTENER_ENTRENAMIENTO } from '../graphql/consultas'

function DetalleEntrenamiento({ id }) {
    const { loading, error, data } = useQuery(
        OBTENER_ENTRENAMIENTO,
        {
            variables: { id },
            skip: !id,
        }
    )

    if (!id) return null

    if (loading) {
        return <p>Cargando detalles del entrenamiento...</p>
    }

    if (error) {
        return <p role="alert">Error al cargar los detalles.</p>
    }

    const entrenamiento = data?.entrenamiento

    if (!entrenamiento) {
        return <p>Entrenamiento no encontrado.</p>
    }

    return (
        <section className="detalle-entrenamiento">
            <h2>{entrenamiento.titulo}</h2>

            <p>Categoría: {entrenamiento.categoria}</p>
            <p>Duración: {entrenamiento.duracion} minutos</p>
            <p>Calorías estimadas: {entrenamiento.calorias} kcal</p>

            <h3>Ejercicios</h3>

            <ul>
                {entrenamiento.ejercicios.map((ejercicio, index) => (
                    <li key={index}>
                        <strong>{ejercicio.nombre}</strong>
                        <p>Series: {ejercicio.series}</p>
                        <p>Repeticiones: {ejercicio.repeticiones}</p>
                    </li>
                ))}
            </ul>
        </section>
    )
}

export default DetalleEntrenamiento
