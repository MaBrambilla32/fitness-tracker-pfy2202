
import React from 'react';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { http, HttpResponse } from 'msw';
import App from '../App';
import { server } from '../mocks/server';

const setup = () => ({
  user: userEvent.setup(),
  ...render(<App />)
});

test('muestra las cuatro rutinas desde REST', async () => {
  setup();

  expect(await screen.findByText('Cardio Energético')).toBeInTheDocument();
  expect(
    screen.getAllByRole('button', { name: /Ver detalles de/ })
  ).toHaveLength(4);
});

test('filtra por categoría y vuelve a todas', async () => {
  const { user } = setup();

  await screen.findByText('Fuerza Total');
  await user.selectOptions(
    screen.getByLabelText(/Filtrar por categoría/),
    'Flexibilidad'
  );

  expect(screen.getByText('Movilidad y Yoga')).toBeInTheDocument();
  expect(screen.queryByText('Fuerza Total')).not.toBeInTheDocument();

  await user.selectOptions(
    screen.getByLabelText(/Filtrar por categoría/),
    'Todas'
  );

  expect(screen.getByText('Fuerza Total')).toBeInTheDocument();
});

test('consulta detalles GraphQL y permite regresar', async () => {
  const { user } = setup();

  await user.click(
    await screen.findByRole('button', {
      name: 'Ver detalles de Cardio Energético'
    })
  );

  expect(await screen.findByText('Saltos de tijera')).toBeInTheDocument();
  expect(screen.getByText(/260 calorías/)).toBeInTheDocument();

  await user.click(
    screen.getByRole('button', { name: /Volver al listado/ })
  );

  expect(screen.getByText('Fuerza Total')).toBeInTheDocument();
});

test('marca como completado, actualiza contador y deshabilita botón', async () => {
  const { user } = setup();

  await user.click(
    await screen.findByRole('button', {
      name: 'Ver detalles de Fuerza Total'
    })
  );

  await user.click(
    await screen.findByRole('button', {
      name: 'Marcar como completado'
    })
  );

  expect(
    screen.getByRole('button', { name: /Entrenamiento completado/ })
  ).toBeDisabled();

  expect(
    within(screen.getByText('Completadas').parentElement).getByText('1')
  ).toBeInTheDocument();

  expect(
    JSON.parse(localStorage.getItem('fitness-completed'))
  ).toEqual(['2']);
});

test('restaura entrenamientos completados guardados', async () => {
  localStorage.setItem('fitness-completed', '["1"]');
  setup();

  expect(
    within(screen.getByText('Completadas').parentElement).getByText('1')
  ).toBeInTheDocument();

  expect(await screen.findByText('Cardio Energético')).toBeInTheDocument();
  expect(screen.getByText('✓ Completado')).toBeInTheDocument();
});

test('tolera almacenamiento local inválido', async () => {
  localStorage.setItem('fitness-completed', 'mal json');
  setup();

  expect(
    within(screen.getByText('Completadas').parentElement).getByText('0')
  ).toBeInTheDocument();

  await screen.findByText('Cardio Energético');
});

test('muestra error REST', async () => {
  server.use(
    http.get('/api/workouts', () => new HttpResponse(null, { status: 500 }))
  );

  setup();

  expect(await screen.findByRole('alert')).toHaveTextContent(
    'No se pudieron cargar'
  );
});

test('muestra error GraphQL', async () => {
  server.use(
    http.post('/graphql', () =>
      HttpResponse.json(
        { errors: [{ message: 'Detalle no disponible' }] },
        { status: 500 }
      )
    )
  );

  const { user } = setup();

  await user.click(
    await screen.findByRole('button', {
      name: 'Ver detalles de HIIT Express'
    })
  );

  expect(await screen.findByRole('alert')).toHaveTextContent(
    'Detalle no disponible'
  );
});

test('muestra mensaje cuando el filtro no tiene resultados', async () => {
  server.use(
    http.get('/api/workouts', () => HttpResponse.json([]))
  );

  setup();

  expect(
    await screen.findByText('No hay entrenamientos en esta categoría.')
  ).toBeInTheDocument();
});
