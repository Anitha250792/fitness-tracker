import React, { useState } from "react";

export default function WorkoutForm({ addWorkout }) {
  const [steps, setSteps] = useState("");
  const [calories, setCalories] = useState("");
  const [exercise, setExercise] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!steps && !calories && !exercise) return;
    addWorkout({ steps, calories, exercise, date: new Date().toLocaleString() });
    setSteps("");
    setCalories("");
    setExercise("");
  };

  return (
    <form onSubmit={handleSubmit} className="form">
      <input
        type="number"
        placeholder="Steps"
        value={steps}
        onChange={(e) => setSteps(e.target.value)}
      />
      <input
        type="number"
        placeholder="Calories"
        value={calories}
        onChange={(e) => setCalories(e.target.value)}
      />
      <input
        type="text"
        placeholder="Exercise"
        value={exercise}
        onChange={(e) => setExercise(e.target.value)}
      />
      <button type="submit">Add Workout</button>
    </form>
  );
}
