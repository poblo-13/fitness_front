
import { render, screen } from '@testing-library/react'
import { ProgresoProvider } from '../context/ProgresoContext'
import MiProgreso from './MiProgreso'

describe('MiProgreso', () => {
    beforeEach(() => {
        localStorage.clear()
    })

    test('muestra un mensaje cuando no hay entrenamientos', () => {
        render(
            <ProgresoProvider>
                <MiProgreso />
            </ProgresoProvider>
        )

        expect(
            screen.getByText(/Todavía no has completado entrenamientos/i)
        ).toBeInTheDocument()

        expect(
            screen.getByRole('heading', { name: 'Mi progreso' })
        ).toBeInTheDocument()
    })

    test('calcula correctamente las estadísticas', () => {
        const registros = [
            {
                id: '1',
                titulo: 'Cardio inicial',
                duracion: 30,
                calorias: 220,
                fecha: '2026-12-11T12:00:00.000Z',
            },
            {
                id: '2',
                titulo: 'Movilidad y flexibilidad',
                duracion: 20,
                calorias: 90,
                fecha: '2026-12-11T13:00:00.000Z',
            },
        ]

        localStorage.setItem(
            'fittrack_progreso',
            JSON.stringify(registros)
        )

        render(
            <ProgresoProvider>
                <MiProgreso />
            </ProgresoProvider>
        )

        expect(screen.getByText('2')).toBeInTheDocument()
        expect(screen.getByText('50')).toBeInTheDocument()
        expect(screen.getByText('310 kcal')).toBeInTheDocument()

        expect(
            screen.getByText('Cardio inicial')
        ).toBeInTheDocument()

        expect(
            screen.getByText('Movilidad y flexibilidad')
        ).toBeInTheDocument()
    })
})
