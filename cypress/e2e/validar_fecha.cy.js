/// <reference types="cypress" />

describe('Validaciones de Citas', () => {

    it('No debe permitir crear citas con fechas pasadas', () => {
        cy.visit('http://127.0.0.1:8000/citas/create')

        // Llenamos datos válidos
        cy.get('input[name="nombre_paciente"]').type('Paciente Del Pasado')
        cy.get('select[name="especialidad"]').select('Pediatría')

        // Ponemos una fecha antigua (Ayer o antes)
        // Usamos una fecha fija vieja para asegurar el error
        cy.get('input[name="fecha_cita"]').type('2020-01-01')

        cy.get('button[type="submit"]').click()

        // VALIDACIÓN:
        // 1. NO deberíamos ver el mensaje de éxito
        cy.contains('Cita creada exitosamente.').should('not.exist')
        cy.contains('The fecha cita field must be a date after today.').should('exist')

        // 2. Deberíamos seguir en la misma página (create)
        cy.url().should('include', '/citas/create')

        // 3. (Opcional) Debería aparecer un mensaje de error de Laravel
        // Laravel suele mostrar errores si usamos la directiva @error en Blade
        // Por ahora verificamos que el input se ponga rojo o aparezca el texto de error si lo tienes configurado
        // Como aun no configuramos la vista para mostrar errores, nos basamos en que NO se creó.
    })
})
