
import { http, HttpResponse } from 'msw/http'
import { graphql } from 'msw/graphql'
import { entrenamientos } from './entrenamientos'

const apiGraphQL = graphql.link('*/graphql')

export const handlers = [
    // API REST: listado de entrenamientos
    http.get('*/api/entrenamientos', () => {
        const listado = entrenamientos.map((entrenamiento) => ({
            id: entrenamiento.id,
            titulo: entrenamiento.titulo,
            duracion: entrenamiento.duracion,
            categoria: entrenamiento.categoria,
        }))

        return HttpResponse.json(listado)
    }),

    // API GraphQL: detalles de un entrenamiento
    apiGraphQL.query('ObtenerEntrenamiento', ({ variables }) => {
        const entrenamiento = entrenamientos.find(
            (item) => item.id === variables.id
        )

        if (!entrenamiento) {
            return HttpResponse.json({
                data: { entrenamiento: null },
                errors: [{ message: 'Entrenamiento no encontrado' }],
            })
        }

        return HttpResponse.json({
            data: {
                entrenamiento,
            },
        })
    }),
]
