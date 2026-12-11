
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Sidebar from './Sidebar'

describe('Sidebar', () => {
    beforeEach(() => {
        window.history.replaceState(null, '', '/')
    })

    test('muestra los enlaces de navegación', () => {
        render(<Sidebar />)

        expect(
            screen.getByRole('link', { name: 'Inicio' })
        ).toBeInTheDocument()

        expect(
            screen.getByRole('link', { name: 'Entrenamientos' })
        ).toBeInTheDocument()

        expect(
            screen.getByRole('link', { name: 'Mi progreso' })
        ).toBeInTheDocument()
    })

    test('marca Inicio como sección activa inicialmente', () => {
        render(<Sidebar />)

        expect(
            screen.getByRole('link', { name: 'Inicio' })
        ).toHaveClass('activo')
    })

    test('reconoce la sección activa desde la URL', () => {
        window.history.replaceState(null, '', '/#progreso')

        render(<Sidebar />)

        expect(
            screen.getByRole('link', { name: 'Mi progreso' })
        ).toHaveClass('activo')
    })

    test('actualiza la sección activa al navegar', async () => {
        const user = userEvent.setup()

        render(<Sidebar />)

        await user.click(
            screen.getByRole('link', { name: 'Mi progreso' })
        )

        await waitFor(() => {
            expect(
                screen.getByRole('link', { name: 'Mi progreso' })
            ).toHaveClass('activo')
        })

        expect(
            screen.getByRole('link', { name: 'Mi progreso' })
        ).toHaveAttribute('aria-current', 'location')
    })

    test('permite expandir y contraer el menú', async () => {
        const user = userEvent.setup()

        render(<Sidebar />)

        const expandir = screen.getByRole('button', {
            name: 'Expandir menú',
        })

        expect(expandir).toHaveAttribute('aria-expanded', 'false')

        await user.click(expandir)

        const contraer = screen.getByRole('button', {
            name: 'Contraer menú',
        })

        expect(contraer).toHaveAttribute('aria-expanded', 'true')

        await user.click(contraer)

        expect(
            screen.getByRole('button', { name: 'Expandir menú' })
        ).toHaveAttribute('aria-expanded', 'false')
    })
})
