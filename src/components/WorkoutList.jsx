import React from "react";

export default function WorkoutList({ workouts }) {
  if (workouts.length === 0) {
    return <div className="empty">No workouts logged yet.</div>;
  }

  return (
    <div className="cards-grid">
      {workouts.map((w, i) => (
        <div key={i} className="card">
          <div className="row">
            <strong>Workout</strong>
            <span className="date">{w.date}</span>
          </div>

          <div className="stats">
            {w.steps && <span className="stat">🚶 {w.steps} steps</span>}
            {w.calories && <span className="stat">🔥 {w.calories} cal</span>}
            {w.exercise && <span className="stat">💪 {w.exercise}</span>}
          </div>
        </div>
      ))}
    </div>
  );
}
