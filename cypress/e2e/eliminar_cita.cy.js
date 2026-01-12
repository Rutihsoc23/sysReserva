/// <reference types="cypress" />

describe('Prueba de Eliminación de Citas', () => {

    it('Debe eliminar una cita existente', () => {
        // 1. Limpiamos cookies/sesión por si acaso
        cy.visit('http://127.0.0.1:8000/citas/create')

        // 2. Creamos un paciente ÚNICO (usamos Date.now() para que el nombre nunca se repita)
        const nombrePaciente = 'Paciente Borrar ' + Date.now();

        cy.get('input[name="nombre_paciente"]').type(nombrePaciente)
        cy.get('select[name="especialidad"]').select('General')
        cy.get('input[name="fecha_cita"]').type('2024-12-01')
        cy.get('button[type="submit"]').click()

        // 3. Verificamos que existe en la lista
        cy.contains(nombrePaciente).should('be.visible')

        // 4. ELIMINAR (La parte crítica mejorada)
        // Paso A: Preparamos a Cypress para que acepte la alerta
        // (Aunque Cypress lo hace automático, esto fuerza a que no falle)
        cy.on('window:confirm', () => true);

        // Paso B: Buscamos el LI que contiene al paciente y dentro de ese LI buscamos el botón
        cy.contains('li', nombrePaciente) // Encuentra la fila del paciente específico
          .find('button')                 // Busca el botón dentro de esa fila
          .contains('Eliminar')           // Asegura que sea el botón de Eliminar
          .click()                        // Click

        // 5. Verificar que desapareció
        // Asegúrate que este texto coincida con tu Controlador (exitosamente vs correctamente)
        cy.contains('Cita eliminada exitosamente.').should('be.visible')
        cy.contains(nombrePaciente).should('not.exist')
    })
})
