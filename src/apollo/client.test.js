
import {
    ApolloClient,
    HttpLink,
    InMemoryCache
} from '@apollo/client'

import client from './client'

describe('Configuración de Apollo Client', () => {
    test('crea correctamente una instancia de Apollo Client', () => {
        expect(client).toBeInstanceOf(ApolloClient)
    })

    test('configura la caché de Apollo Client', () => {
        expect(client.cache).toBeInstanceOf(InMemoryCache)
    })

    test('configura un enlace HTTP para GraphQL', () => {
        expect(client.link).toBeInstanceOf(HttpLink)
    })
})
