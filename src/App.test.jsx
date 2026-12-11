
import { render, screen } from '@testing-library/react'
import App from './App'

jest.mock('./components/Sidebar', () => ({
    __esModule: true,
    default: function SidebarSimulado() {
        return <nav aria-label="Navegación principal">Menú lateral</nav>
    },
}))

jest.mock('./components/ListaEntrenamientos', () => ({
    __esModule: true,
    default: function ListaSimulada() {
        return <div>Listado de entrenamientos simulado</div>
    },
}))

jest.mock('./components/MiProgreso', () => ({
    __esModule: true,
    default: function ProgresoSimulado() {
        return <section>Progreso simulado</section>
    },
}))

describe('App', () => {
    test('muestra el encabezado de FIT TRACK', () => {
        render(<App />)

        expect(
            screen.getByRole('heading', { name: 'FIT TRACK' })
        ).toBeInTheDocument()
    })

    test('integra las secciones principales', () => {
        render(<App />)

        expect(
            screen.getByText('Menú lateral')
        ).toBeInTheDocument()

        expect(
            screen.getByText('Listado de entrenamientos simulado')
        ).toBeInTheDocument()

        expect(
            screen.getByText('Progreso simulado')
        ).toBeInTheDocument()
    })

    test('muestra la descripción de entrenamientos', () => {
        render(<App />)

        expect(
            screen.getByRole('heading', {
                name: 'Entrenamientos disponibles',
            })
        ).toBeInTheDocument()

        expect(
            screen.getByText(/Explora rutinas de cardio/i)
        ).toBeInTheDocument()
    })
})
