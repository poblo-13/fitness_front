
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { obtenerEntrenamientos } from '../services/entrenamientosApi'
import ListaEntrenamientos from './ListaEntrenamientos'

jest.mock('../services/entrenamientosApi', () => ({
    obtenerEntrenamientos: jest.fn(),
}))

jest.mock('./DetalleEntrenamiento', () => ({
    __esModule: true,
    default: function DetalleSimulado({ id }) {
        return <div data-testid="detalle-simulado">{id}</div>
    },
}))

const entrenamientos = [
    {
        id: 'cardio-inicial',
        titulo: 'Cardio inicial',
        categoria: 'Cardio',
        duracion: 30,
    },
    {
        id: 'fuerza-superior',
        titulo: 'Fuerza de tren superior',
        categoria: 'Fuerza',
        duracion: 45,
    },
]

describe('ListaEntrenamientos', () => {
    beforeEach(() => {
        jest.clearAllMocks()
    })

    test('muestra el estado de carga', () => {
        obtenerEntrenamientos.mockReturnValue(
            new Promise(() => { })
        )

        render(<ListaEntrenamientos />)

        expect(
            screen.getByRole('status')
        ).toHaveTextContent('Cargando entrenamientos...')
    })

    test('muestra los entrenamientos recibidos', async () => {
        obtenerEntrenamientos.mockResolvedValue(entrenamientos)

        render(<ListaEntrenamientos />)

        expect(
            await screen.findByText('Cardio inicial')
        ).toBeInTheDocument()

        expect(
            screen.getByText('Fuerza de tren superior')
        ).toBeInTheDocument()

        expect(
            screen.getAllByRole('button', { name: 'Ver detalles' })
        ).toHaveLength(2)
    })

    test('muestra un mensaje si la lista está vacía', async () => {
        obtenerEntrenamientos.mockResolvedValue([])

        render(<ListaEntrenamientos />)

        expect(
            await screen.findByText(
                'No hay entrenamientos disponibles.'
            )
        ).toBeInTheDocument()
    })

    test('muestra un error cuando falla la API', async () => {
        obtenerEntrenamientos.mockRejectedValue(
            new Error('Error al consultar entrenamientos')
        )

        render(<ListaEntrenamientos />)

        expect(
            await screen.findByRole('alert')
        ).toHaveTextContent(
            'Error al consultar entrenamientos'
        )
    })

    test('permite abrir y cerrar los detalles', async () => {
        const user = userEvent.setup()

        obtenerEntrenamientos.mockResolvedValue(entrenamientos)

        render(<ListaEntrenamientos />)

        await screen.findByText('Cardio inicial')

        await user.click(
            screen.getAllByRole('button', {
                name: 'Ver detalles',
            })[0]
        )

        expect(
            screen.getByTestId('detalle-simulado')
        ).toHaveTextContent('cardio-inicial')

        await user.click(
            screen.getByRole('button', {
                name: 'Cerrar detalles',
            })
        )

        expect(
            screen.queryByTestId('detalle-simulado')
        ).not.toBeInTheDocument()
    })

    test('permite cambiar de entrenamiento seleccionado', async () => {
        const user = userEvent.setup()

        obtenerEntrenamientos.mockResolvedValue(entrenamientos)

        render(<ListaEntrenamientos />)

        await screen.findByText('Cardio inicial')

        await user.click(
            screen.getAllByRole('button', {
                name: 'Ver detalles',
            })[0]
        )

        expect(
            screen.getByTestId('detalle-simulado')
        ).toHaveTextContent('cardio-inicial')

        await user.click(
            screen.getByRole('button', {
                name: 'Ver detalles',
            })
        )

        expect(
            screen.getByTestId('detalle-simulado')
        ).toHaveTextContent('fuerza-superior')
    })
})
