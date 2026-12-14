import React from 'react';

export default function WorkoutCard({ workout, onSelect, completed }) {
  return (
    <article className="card">
      <div className="icon" aria-hidden="true">
        {workout.emoji}
      </div>

      <div className="tag">{workout.category}</div>

      <h3>{workout.title}</h3>

      <p>{workout.description}</p>

      <div className="card-bottom">
        <span>⏱ {workout.duration} min</span>

        <button
          onClick={() => onSelect(workout)}
          aria-label={`Ver detalles de ${workout.title}`}
        >
          Ver detalles →
        </button>
      </div>

      {completed && (
        <span className="done">✓ Completado</span>
      )}
    </article>
  );
}
