
import { ApolloClient, HttpLink, InMemoryCache } from '@apollo/client'

const client = new ApolloClient({
    link: new HttpLink({
        uri: new URL('graphql', document.baseURI).pathname,
    }),
    cache: new InMemoryCache(),
})

export default client
