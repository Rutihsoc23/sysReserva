/// <reference types="cypress" />

describe('Prueba de Edición de Citas', () => {

    it('Debe permitir editar una cita existente', () => {
        // 1. Primero creamos una cita para tener algo que editar
        // (En un entorno real usaríamos factories o seeds, pero aquí lo haremos vía UI rápido)
        cy.visit('http://127.0.0.1:8000/citas/create')
        const nombrePaciente = 'Paciente Error';
        cy.get('input[name="nombre_paciente"]').type(nombrePaciente)
        cy.get('select[name="especialidad"]').select('General')
        cy.get('input[name="fecha_cita"]').type('2024-12-01')
        cy.get('button[type="submit"]').click()

        // 2. Ahora sí, probamos la EDICIÓN
        // Verificamos que estamos en el index y vemos la cita
        cy.contains('Paciente Error').should('be.visible')

        // Hacemos clic en el botón Editar (buscamos el botón que contenga "Editar")
        cy.contains('li', nombrePaciente) // Encuentra la fila del paciente específico
          .contains('Editar')           // Asegura que sea el botón de Editar
          .click()

        // 3. Verificamos que la URL cambió a una de edición
        cy.url().should('include', '/edit')

        // 4. Modificamos los datos (limpiamos el campo primero con clear)
        cy.get('input[name="nombre_paciente"]').clear().type('Paciente Corregido')
        cy.get('select[name="especialidad"]').select('Pediatría')
        cy.get('button[type="submit"]').click()

        // 5. Verificamos resultados
        cy.contains('Cita actualizada exitosamente.').should('be.visible')
        cy.contains('Paciente Corregido').should('be.visible')
        cy.contains('Paciente Error').should('not.exist') // El viejo ya no debe estar
    })
})
