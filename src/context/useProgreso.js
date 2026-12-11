
import { useContext } from 'react'
import { ProgresoContext } from './contextoProgreso'

export function useProgreso() {
    const contexto = useContext(ProgresoContext)

    if (!contexto) {
        throw new Error(
            'useProgreso debe utilizarse dentro de ProgresoProvider'
        )
    }

    return contexto
}
