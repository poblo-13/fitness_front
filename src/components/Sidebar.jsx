
import { useEffect, useState } from 'react'
import {
    Activity,
    House,
    Dumbbell,
    ChartNoAxesColumn,
    PanelLeftClose,
    PanelLeftOpen,
} from 'lucide-react'
import './Sidebar.css'

function Sidebar() {
    const [expandido, setExpandido] = useState(false)

    const [seccionActiva, setSeccionActiva] = useState(
        () => window.location.hash || '#inicio'
    )

    useEffect(() => {
        function actualizarSeccion() {
            setSeccionActiva(window.location.hash || '#inicio')
        }

        window.addEventListener('hashchange', actualizarSeccion)

        return () => {
            window.removeEventListener('hashchange', actualizarSeccion)
        }
    }, [])

    return (
        <aside className={`sidebar ${expandido ? 'expandido' : ''}`}>
            <div className="sidebar-logo">
                <Activity size={24} />
                {expandido && <span>FIT TRACK</span>}
            </div>

            <nav className="sidebar-nav" aria-label="Navegación principal">
                <a
                    href="#inicio"
                    className={`sidebar-enlace ${seccionActiva === '#inicio' ? 'activo' : ''}`}
                    aria-label="Inicio"
                    aria-current={seccionActiva === '#inicio' ? 'location' : undefined}
                >
                    <House size={21} />
                    {expandido && <span>Inicio</span>}
                </a>

                <a
                    href="#entrenamientos"
                    className={`sidebar-enlace ${seccionActiva === '#entrenamientos' ? 'activo' : ''}`}
                    aria-label="Entrenamientos"
                    aria-current={seccionActiva === '#entrenamientos' ? 'location' : undefined}
                >
                    <Dumbbell size={21} />
                    {expandido && <span>Entrenamientos</span>}
                </a>

                <a
                    href="#progreso"
                    className={`sidebar-enlace ${seccionActiva === '#progreso' ? 'activo' : ''}`}
                    aria-label="Mi progreso"
                    aria-current={seccionActiva === '#progreso' ? 'location' : undefined}
                >
                    <ChartNoAxesColumn size={21} />
                    {expandido && <span>Mi progreso</span>}
                </a>
            </nav>

            <button
                type="button"
                className="sidebar-toggle"
                onClick={() => setExpandido((anterior) => !anterior)}
                aria-label={expandido ? 'Contraer menú' : 'Expandir menú'}
                aria-expanded={expandido}
            >
                {expandido
                    ? <PanelLeftClose size={21} />
                    : <PanelLeftOpen size={21} />
                }
                {expandido && <span>Contraer</span>}
            </button>
        </aside>
    )
}

export default Sidebar
