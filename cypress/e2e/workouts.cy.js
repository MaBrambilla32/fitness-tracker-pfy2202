
describe('Fitness Tracker - flujos principales', () => {
  beforeEach(() => {
    cy.clearLocalStorage();
    cy.visit('/');
  });

  it('muestra la portada y el catálogo REST', () => {
    cy.contains('Entrena a tu ritmo.');
    cy.contains('Cardio Energético');
    cy.contains('Fuerza Total');
  });

  it('filtra rutinas por categoría', () => {
    cy.get('select').select('Flexibilidad');
    cy.contains('Movilidad y Yoga');
    cy.contains('Cardio Energético').should('not.exist');
  });

  it('consulta los ejercicios mediante GraphQL', () => {
    cy.get('button[aria-label="Ver detalles de Cardio Energético"]')
      .click();

    cy.contains('Saltos de tijera');
    cy.contains('260 calorías');
  });

  it('registra un entrenamiento completado y conserva el estado', () => {
    cy.get('button[aria-label="Ver detalles de Fuerza Total"]')
      .click();

    cy.contains('Flexiones');

    cy.contains('button', 'Marcar como completado')
      .click();

    cy.contains('Entrenamiento completado');

    cy.reload();

    cy.contains('Completadas')
      .parent()
      .contains('1');
  });
});
