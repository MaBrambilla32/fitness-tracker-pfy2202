import React from 'react';

export default function WorkoutDetail({
  workout,
  detail,
  onClose,
  onComplete,
  completed,
  loading,
  error
}) {
  return (
    <section
      className="detail"
      aria-label="Detalles del entrenamiento"
    >
      <button className="back" onClick={onClose}>
        ← Volver al listado
      </button>

      <h2>{workout.title}</h2>

      <p>
        {workout.category} · {workout.duration} minutos
      </p>

      {loading && (
        <p role="status">Cargando detalles...</p>
      )}

      {error && <p role="alert">{error}</p>}

      {detail && (
        <>
          <div className="calories">
            🔥 {detail.calories} calorías estimadas
          </div>

          <h3>Ejercicios</h3>

          <ul>
            {detail.exercises.map(e => (
              <li key={e.name}>
                <strong>{e.name}</strong>
                <span>{e.repetitions}</span>
              </li>
            ))}
          </ul>

          <button
            className="primary"
            disabled={completed}
            onClick={() => onComplete(workout.id)}
          >
            {completed
              ? '✓ Entrenamiento completado'
              : 'Marcar como completado'}
          </button>
        </>
      )}
    </section>
  );
}
