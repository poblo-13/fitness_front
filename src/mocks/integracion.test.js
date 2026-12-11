
import { print } from 'graphql'
import { server } from './server'
import { OBTENER_ENTRENAMIENTO } from '../graphql/consultas'
import { http, HttpResponse } from 'msw'


beforeAll(() => {
    server.listen({
        onUnhandledRequest: 'error',
    })
})

afterEach(() => {
    server.resetHandlers()
})

afterAll(() => {
    server.close()
})

describe('Integración con MSW', () => {
    test('obtiene el listado de entrenamientos mediante REST', async () => {
        const respuesta = await fetch(
            'http://localhost/api/entrenamientos'
        )

        expect(respuesta.status).toBe(200)

        const datos = await respuesta.json()

        expect(datos).toHaveLength(4)
        expect(datos[0].titulo).toBe('Cardio inicial')
        expect(datos[0].categoria).toBe('Cardio')
    })

    test('obtiene los detalles mediante GraphQL', async () => {
        const respuesta = await fetch(
            'http://localhost/graphql',
            {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    query: print(OBTENER_ENTRENAMIENTO),
                    variables: {
                        id: 'cardio-inicial',
                    },
                }),
            }
        )

        expect(respuesta.status).toBe(200)

        const resultado = await respuesta.json()

        expect(resultado.data.entrenamiento.titulo)
            .toBe('Cardio inicial')

        expect(resultado.data.entrenamiento.calorias)
            .toBe(220)

        expect(resultado.data.entrenamiento.ejercicios)
            .toHaveLength(3)
    })

    test('simula un error HTTP 500 en REST', async () => {
        server.use(
            http.get('http://localhost/api/entrenamientos', () => {
                return HttpResponse.json(
                    { mensaje: 'Error interno del servidor' },
                    { status: 500 }
                )
            })
        )

        const respuesta = await fetch(
            'http://localhost/api/entrenamientos'
        )

        expect(respuesta.status).toBe(500)
        expect(respuesta.ok).toBe(false)
    })

    test('simula una lista vacía de entrenamientos', async () => {
        server.use(
            http.get('http://localhost/api/entrenamientos', () => {
                return HttpResponse.json([])
            })
        )

        const respuesta = await fetch(
            'http://localhost/api/entrenamientos'
        )

        const datos = await respuesta.json()

        expect(respuesta.status).toBe(200)
        expect(datos).toEqual([])
    })

    test('simula un fallo de conexión', async () => {
        server.use(
            http.get('http://localhost/api/entrenamientos', () => {
                return HttpResponse.error()
            })
        )

        await expect(
            fetch('http://localhost/api/entrenamientos')
        ).rejects.toThrow()
    })

})
