
describe('FIT TRACK - Entrenamientos', () => {
    it('muestra los entrenamientos disponibles desde REST', () => {
        cy.visit('/')

        cy.contains('Cardio inicial').should('be.visible')

        cy.contains('Fuerza de tren superior')
            .should('be.visible')

        cy.contains('Movilidad y flexibilidad')
            .should('be.visible')

        cy.contains('Cardio de alta intensidad')
            .should('be.visible')
    })

    it('muestra los detalles de un entrenamiento mediante GraphQL', () => {
        cy.visit('/')

        cy.contains('Cardio inicial').should('be.visible')

        cy.contains('button', 'Ver detalles')
            .first()
            .click()

        cy.contains('Jumping jacks').should('be.visible')
        cy.contains('Sentadillas').should('be.visible')
        cy.contains('Mountain climbers').should('be.visible')

        cy.contains('button', 'Cerrar detalles').click()

        cy.contains('Jumping jacks').should('not.exist')
    })

    it('registra un entrenamiento completado y actualiza el progreso', () => {
        cy.visit('/', {
            onBeforeLoad(win) {
                win.localStorage.clear()
            },
        })

        cy.contains('Cardio inicial').should('be.visible')

        cy.contains('button', 'Ver detalles')
            .first()
            .click()

        cy.contains('Jumping jacks').should('be.visible')

        cy.contains('button', 'Marcar como completado')
            .click()

        cy.contains('¿Terminaste este entrenamiento?')
            .should('be.visible')

        cy.contains('button', 'Sí, registrar')
            .click()

        cy.contains('button', 'Entrenamiento registrado')
            .should('be.disabled')

        cy.contains('Entrenamientos completados')
            .parent()
            .should('contain.text', '1')

        cy.contains('Minutos acumulados')
            .parent()
            .should('contain.text', '30')

        cy.contains('Calorías estimadas')
            .parent()
            .should('contain.text', '220')
    })

    it('conserva el progreso después de recargar la página', () => {
        cy.visit('/', {
            onBeforeLoad(win) {
                win.localStorage.clear()
            },
        })

        cy.contains('Cardio inicial').should('be.visible')

        cy.contains('button', 'Ver detalles')
            .first()
            .click()

        cy.contains('Jumping jacks').should('be.visible')

        cy.contains('button', 'Marcar como completado')
            .click()

        cy.contains('button', 'Sí, registrar')
            .click()

        cy.contains('Entrenamientos completados')
            .parent()
            .should('contain.text', '1')

        // Comprobamos que los datos se guardaron.
        cy.window().then((win) => {
            const historial = JSON.parse(
                win.localStorage.getItem('fittrack_progreso')
            )

            expect(historial).to.have.length(1)
            expect(historial[0].titulo).to.equal('Cardio inicial')
        })

        // Recargamos la aplicación.
        cy.reload()

        // El progreso debe mantenerse.
        cy.contains('Entrenamientos completados')
            .parent()
            .should('contain.text', '1')

        cy.contains('Minutos acumulados')
            .parent()
            .should('contain.text', '30')

        cy.contains('Calorías estimadas')
            .parent()
            .should('contain.text', '220')

        cy.contains('Historial de entrenamientos')
            .should('be.visible')
    })
})
