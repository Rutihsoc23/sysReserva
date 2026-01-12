/// <reference types="cypress" />

describe('Pruebas del Sistema de Citas', () => {

  it('Debe permitir crear una nueva cita médica', () => {
    // 1. Visitar el formulario de creación
    // Asegúrate de que tu servidor Laravel esté corriendo (php artisan serve)
    cy.visit('http://127.0.0.1:8000/citas/create')

    // 2. Llenar el formulario
    // Usamos los selectores CSS (id, name, o clase)
    cy.get('input[name="nombre_paciente"]').type('Juan Perez')
    cy.get('select[name="especialidad"]').select('Cardiología')
    cy.get('input[name="fecha_cita"]').type('2024-12-01')

    // 3. Enviar el formulario
    cy.get('button[type="submit"]').click()

    // 4. Aserciones (Verificaciones)
    // Verificar que nos redirigió a la lista
    cy.url().should('include', '/citas')

    // Verificar que aparece el mensaje de éxito
    cy.contains('Cita creada exitosamente').should('be.visible')

    // Verificar que el paciente está en la lista
    cy.contains('Juan Perez').should('be.visible')
  })
})
