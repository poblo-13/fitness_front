
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MockedProvider } from '@apollo/client/testing/react'
import { OBTENER_ENTRENAMIENTO } from '../graphql/consultas'
import { useProgreso } from '../context/useProgreso'
import DetalleEntrenamiento from './DetalleEntrenamiento'

jest.mock('../context/useProgreso', () => ({
    useProgreso: jest.fn(),
}))

const registrarEntrenamiento = jest.fn()

const entrenamiento = {
    id: 'cardio-inicial',
    titulo: 'Cardio inicial',
    duracion: 30,
    categoria: 'Cardio',
    calorias: 220,
    ejercicios: [
        {
            nombre: 'Jumping jacks',
            series: 3,
            repeticiones: 20,
        },
    ],
}

function crearMock(datos = entrenamiento) {
    return {
        request: {
            query: OBTENER_ENTRENAMIENTO,
            variables: { id: 'cardio-inicial' },
        },
        result: {
            data: {
                entrenamiento: datos,
            },
        },
        delay: 50,
    }
}

function renderDetalle(mocks = [crearMock()]) {
    return render(
        <MockedProvider mocks={mocks}>
            <DetalleEntrenamiento id="cardio-inicial" />
        </MockedProvider>
    )
}

describe('DetalleEntrenamiento', () => {
    beforeEach(() => {
        jest.clearAllMocks()
        useProgreso.mockReturnValue({
            registrarEntrenamiento,
        })
    })

    test('muestra el estado de carga', () => {
        renderDetalle()

        expect(
            screen.getByRole('status')
        ).toHaveTextContent('Cargando detalles...')
    })

    test('muestra los detalles obtenidos por GraphQL', async () => {
        renderDetalle()

        expect(
            await screen.findByRole('heading', {
                name: 'Cardio inicial',
            })
        ).toBeInTheDocument()

        expect(
            screen.getByText('Jumping jacks')
        ).toBeInTheDocument()

        expect(
            screen.getByText(/Calorías: 220 kcal/)
        ).toBeInTheDocument()
    })

    test('muestra un error cuando falla GraphQL', async () => {
        const mockError = {
            request: {
                query: OBTENER_ENTRENAMIENTO,
                variables: { id: 'cardio-inicial' },
            },
            error: new Error('Error de conexión'),
        }

        renderDetalle([mockError])

        expect(
            await screen.findByRole('alert')
        ).toHaveTextContent('Error al cargar los detalles.')
    })

    test('maneja un entrenamiento inexistente', async () => {
        renderDetalle([crearMock(null)])

        expect(
            await screen.findByText('Entrenamiento no encontrado.')
        ).toBeInTheDocument()
    })

    test('muestra un mensaje cuando no hay ejercicios', async () => {
        renderDetalle([
            crearMock({
                ...entrenamiento,
                ejercicios: [],
            }),
        ])

        expect(
            await screen.findByText('No hay ejercicios disponibles.')
        ).toBeInTheDocument()
    })

    test('cancelar no registra el entrenamiento', async () => {
        const user = userEvent.setup()

        renderDetalle()

        await screen.findByText('Jumping jacks')

        await user.click(
            screen.getByRole('button', {
                name: 'Marcar como completado',
            })
        )

        expect(
            screen.getByText('¿Terminaste este entrenamiento?')
        ).toBeInTheDocument()

        await user.click(
            screen.getByRole('button', {
                name: 'Cancelar',
            })
        )

        expect(
            registrarEntrenamiento
        ).not.toHaveBeenCalled()
    })

    test('registra el entrenamiento al confirmar', async () => {
        const user = userEvent.setup()

        renderDetalle()

        await screen.findByText('Jumping jacks')

        await user.click(
            screen.getByRole('button', {
                name: 'Marcar como completado',
            })
        )

        await user.click(
            screen.getByRole('button', {
                name: 'Sí, registrar',
            })
        )

        expect(
            registrarEntrenamiento
        ).toHaveBeenCalledWith(entrenamiento)

        expect(
            registrarEntrenamiento
        ).toHaveBeenCalledTimes(1)

        expect(
            screen.getByRole('button', {
                name: /Entrenamiento registrado/,
            })
        ).toBeDisabled()
    })
})
