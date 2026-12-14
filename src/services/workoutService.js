export async function getWorkouts() {
  const response = await fetch('/api/workouts');

  if (!response.ok) {
    throw new Error('No se pudieron cargar los entrenamientos');
  }

  return response.json();
}

export async function getWorkoutDetail(id) {
  const response = await fetch('/graphql', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      query: `
        query Workout($id: ID!) {
          workout(id: $id) {
            id
            calories
            exercises {
              name
              repetitions
            }
          }
        }
      `,
      variables: { id }
    })
  });

  const responseText = await response.text();

  if (!responseText.trim()) {
    throw new Error('El servidor no entregó los detalles del entrenamiento');
  }

  let result;

  try {
    result = JSON.parse(responseText);
  } catch {
    throw new Error('El servidor entregó una respuesta inválida');
  }

  if (!response.ok || result.errors?.length) {
    throw new Error(
      result.errors?.[0]?.message || 'Error al cargar detalles'
    );
  }

  if (!result.data?.workout) {
    throw new Error('No se encontraron los detalles del entrenamiento');
  }

  return result.data.workout;
}
