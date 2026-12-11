
import { obtenerEntrenamientos } from './entrenamientosApi'
import { jest } from '@jest/globals'

const fetchOriginal = globalThis.fetch

describe('API REST de entrenamientos', () => {
    beforeEach(() => {
        globalThis.fetch = jest.fn()
    })

    afterAll(() => {
        globalThis.fetch = fetchOriginal
    })

    test('obtiene los entrenamientos correctamente', async () => {
        const entrenamientos = [
            {
                id: 'cardio-inicial',
                titulo: 'Cardio inicial',
                duracion: 30,
                categoria: 'Cardio',
            },
        ]

        globalThis.fetch.mockResolvedValue({
            ok: true,
            json: async () => entrenamientos,
        })

        const resultado = await obtenerEntrenamientos()

        expect(resultado).toEqual(entrenamientos)
        expect(globalThis.fetch).toHaveBeenCalledWith(
            '/api/entrenamientos'
        )
    })

    test('maneja un error HTTP 500', async () => {
        globalThis.fetch.mockResolvedValue({
            ok: false,
            status: 500,
        })

        await expect(obtenerEntrenamientos()).rejects.toThrow(
            'No fue posible cargar los entrenamientos.'
        )
    })

    test('rechaza respuestas con formato incorrecto', async () => {
        globalThis.fetch.mockResolvedValue({
            ok: true,
            json: async () => ({ mensaje: 'Datos incorrectos' }),
        })

        await expect(obtenerEntrenamientos()).rejects.toThrow(
            'El servicio devolvió un formato incorrecto.'
        )
    })

    test('acepta una lista vacía de entrenamientos', async () => {
        globalThis.fetch.mockResolvedValue({
            ok: true,
            json: async () => [],
        })

        const resultado = await obtenerEntrenamientos()

        expect(resultado).toEqual([])
    })

    test('maneja errores de conexión', async () => {
        globalThis.fetch.mockRejectedValue(
            new Error('Error de conexión')
        )

        await expect(obtenerEntrenamientos()).rejects.toThrow(
            'Error de conexión'
        )
    })
})
