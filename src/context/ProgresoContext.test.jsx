
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { ProgresoProvider } from './ProgresoContext'
import { useProgreso } from './useProgreso'

function ComponentePrueba() {
    const { historial, registrarEntrenamiento } = useProgreso()

    return (
        <div>
            <p>Registros: {historial.length}</p>

            <button
                type="button"
                onClick={() =>
                    registrarEntrenamiento({
                        id: 'cardio-inicial',
                        titulo: 'Cardio inicial',
                        duracion: 30,
                        calorias: 220,
                    })
                }
            >
                Registrar entrenamiento
            </button>
        </div>
    )
}

describe('ProgresoContext', () => {
    beforeEach(() => {
        localStorage.clear()
    })

    test('registra un entrenamiento correctamente', async () => {
        const user = userEvent.setup()

        render(
            <ProgresoProvider>
                <ComponentePrueba />
            </ProgresoProvider>
        )

        expect(screen.getByText('Registros: 0')).toBeInTheDocument()

        await user.click(
            screen.getByRole('button', {
                name: 'Registrar entrenamiento',
            })
        )

        expect(screen.getByText('Registros: 1')).toBeInTheDocument()

        const registros = JSON.parse(
            localStorage.getItem('fittrack_progreso')
        )

        expect(registros).toHaveLength(1)
        expect(registros[0].titulo).toBe('Cardio inicial')
        expect(registros[0].duracion).toBe(30)
    })

    test('recupera entrenamientos guardados', () => {
        const registros = [
            {
                id: 'registro-1',
                entrenamientoId: 'cardio-inicial',
                titulo: 'Cardio inicial',
                duracion: 30,
                calorias: 220,
                fecha: '2026-12-11T12:00:00.000Z',
            },
        ]

        localStorage.setItem(
            'fittrack_progreso',
            JSON.stringify(registros)
        )

        render(
            <ProgresoProvider>
                <ComponentePrueba />
            </ProgresoProvider>
        )

        expect(screen.getByText('Registros: 1')).toBeInTheDocument()
    })

    test('maneja datos inválidos en localStorage', () => {
        localStorage.setItem('fittrack_progreso', 'datos-invalidos')

        render(
            <ProgresoProvider>
                <ComponentePrueba />
            </ProgresoProvider>
        )

        expect(screen.getByText('Registros: 0')).toBeInTheDocument()
    })
})
