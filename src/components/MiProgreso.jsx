
import { useProgreso } from '../context/useProgreso'

function MiProgreso() {
    const { historial } = useProgreso()

    const totalEntrenamientos = historial.length

    const totalMinutos = historial.reduce(
        (total, registro) => total + Number(registro.duracion || 0),
        0
    )

    const totalCalorias = historial.reduce(
        (total, registro) => total + Number(registro.calorias || 0),
        0
    )

    return (
        <section
            id="progreso"
            className="seccion-progreso"
            aria-labelledby="titulo-progreso"
        >
            <header className="progreso-encabezado">
                <h2 id="titulo-progreso">Mi progreso</h2>
                <p>
                    Consulta tus entrenamientos completados
                    y revisa tu actividad acumulada.
                </p>
            </header>

            <div className="progreso-estadisticas">
                <article className="progreso-estadistica">
                    <span>Entrenamientos completados</span>
                    <strong>{totalEntrenamientos}</strong>
                </article>

                <article className="progreso-estadistica">
                    <span>Minutos acumulados</span>
                    <strong>{totalMinutos}</strong>
                </article>

                <article className="progreso-estadistica">
                    <span>Calorías estimadas</span>
                    <strong>{totalCalorias} kcal</strong>
                </article>
            </div>

            <div className="progreso-historial">
                <h3>Historial de entrenamientos</h3>

                {historial.length === 0 ? (
                    <p className="progreso-vacio">
                        Todavía no has completado entrenamientos.
                        ¡Comienza registrando tu primera rutina!
                    </p>
                ) : (
                    <ul className="progreso-lista">
                        {historial.map((registro) => (
                            <li
                                key={registro.id}
                                className="progreso-registro"
                            >
                                <div className="progreso-registro-info">
                                    <strong>{registro.titulo}</strong>
                                    <time dateTime={registro.fecha}>
                                        {new Date(registro.fecha).toLocaleString(
                                            'es-CL',
                                            {
                                                day: '2-digit',
                                                month: 'short',
                                                year: 'numeric',
                                                hour: '2-digit',
                                                minute: '2-digit',
                                            }
                                        )}
                                    </time>
                                </div>

                                <div className="progreso-registro-datos">
                                    <span>{registro.duracion} min</span>
                                    <span>{registro.calorias} kcal</span>
                                </div>
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </section>
    )
}

export default MiProgreso
