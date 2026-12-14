import React, { useEffect, useState } from 'react';
import WorkoutCard from './components/WorkoutCard';
import WorkoutDetail from './components/WorkoutDetail';
import { getWorkouts, getWorkoutDetail } from './services/workoutService';

export default function App() {
  const [workouts, setWorkouts] = useState([]);
  const [selected, setSelected] = useState(null);
  const [detail, setDetail] = useState(null);
  const [loading, setLoading] = useState(true);
  const [detailLoading, setDetailLoading] = useState(false);
  const [error, setError] = useState('');
  const [detailError, setDetailError] = useState('');
  const [category, setCategory] = useState('Todas');

  const [completed, setCompleted] = useState(() => {
    try {
      return JSON.parse(
        localStorage.getItem('fitness-completed') || '[]'
      );
    } catch {
      return [];
    }
  });

  useEffect(() => {
    let active = true;

    getWorkouts()
      .then(data => {
        if (active) setWorkouts(data);
      })
      .catch(e => {
        if (active) setError(e.message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  async function selectWorkout(workout) {
    setSelected(workout);
    setDetail(null);
    setDetailError('');
    setDetailLoading(true);

    try {
      const data = await getWorkoutDetail(workout.id);
      setDetail(data);
    } catch (e) {
      setDetailError(e.message);
    } finally {
      setDetailLoading(false);
    }
  }

  function complete(id) {
    setCompleted(old => {
      const next = old.includes(id) ? old : [...old, id];

      localStorage.setItem(
        'fitness-completed',
        JSON.stringify(next)
      );

      return next;
    });
  }

  const visible = workouts.filter(
    w => category === 'Todas' || w.category === category
  );

  return (
    <>
      <header className="top">
        <div className="shell nav">
          <div className="brand">
            ✦ FIT<span>TRACK</span>
          </div>
          <span>Tu progreso comienza hoy</span>
        </div>
      </header>

      <main className="shell">
        <section className="hero">
          <div>
            <div className="eyebrow">TU ESPACIO FITNESS</div>

            <h1>
              Entrena a tu ritmo.
              <br />
              <em>Supera tus límites.</em>
            </h1>

            <p>
              Encuentra tu próxima rutina, sigue tus avances
              y celebra cada logro.
            </p>

            <div className="stats">
              <div>
                <strong>{workouts.length}</strong>
                <small>Rutinas disponibles</small>
              </div>

              <div>
                <strong>{completed.length}</strong>
                <small>Completadas</small>
              </div>
            </div>
          </div>

          <div className="hero-art" aria-hidden="true">
            💪<span>MOVE<br />MORE</span>
          </div>
        </section>

        {selected ? (
          <WorkoutDetail
            workout={selected}
            detail={detail}
            loading={detailLoading}
            error={detailError}
            completed={completed.includes(selected.id)}
            onClose={() => setSelected(null)}
            onComplete={complete}
          />
        ) : (
          <section className="listing">
            <div className="section-title">
              <div>
                <div className="eyebrow">
                  DESCUBRE TU POTENCIAL
                </div>
                <h2>Explora entrenamientos</h2>
              </div>

              <label>
                Filtrar por categoría

                <select
                  value={category}
                  onChange={e => setCategory(e.target.value)}
                >
                  <option>Todas</option>
                  <option>Cardio</option>
                  <option>Fuerza</option>
                  <option>Flexibilidad</option>
                </select>
              </label>
            </div>

            {loading && (
              <p role="status">Cargando entrenamientos...</p>
            )}

            {error && <p role="alert">{error}</p>}

            <div className="grid">
              {visible.map(w => (
                <WorkoutCard
                  key={w.id}
                  workout={w}
                  completed={completed.includes(w.id)}
                  onSelect={selectWorkout}
                />
              ))}
            </div>

            {!loading && !error && visible.length === 0 && (
              <p>No hay entrenamientos en esta categoría.</p>
            )}
          </section>
        )}
      </main>

      <footer>
        Fitness Tracker · Desarrollo Frontend II · PFY2202
      </footer>
    </>
  );
}
