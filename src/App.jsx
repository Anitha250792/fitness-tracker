// src/App.jsx
import React, { useState, useEffect, useContext } from "react";
import { PreferencesProvider, PreferencesContext } from "./context/PreferencesContext.jsx";
import WorkoutForm from "./components/WorkoutForm.jsx";
import WorkoutList from "./components/WorkoutList.jsx";
import Preferences from "./components/Preferences.jsx";
import useWindowSize from "./hooks/useWindowSize.js";
import "./styles.css";

function AppContent() {
  const { preferences } = useContext(PreferencesContext);
  const [workouts, setWorkouts] = useState(() => {
    const saved = localStorage.getItem("workouts");
    return saved ? JSON.parse(saved) : [];
  });

  const { width } = useWindowSize();

  // Save workouts to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem("workouts", JSON.stringify(workouts));
  }, [workouts]);

  // Reminder notification every hour
  useEffect(() => {
    const interval = setInterval(() => {
      alert("⏰ Don’t forget to log your workout!");
    }, 3600000); // 1 hour

    return () => clearInterval(interval);
  }, []);

  return (
    <div className={`app ${preferences.theme}`}>
      <div className="container">
        <h1>🏋️ Fitness Tracker</h1>
        <p className="sub">
          Log workouts, track steps & calories — responsive dashboard
        </p>

        <div className="controls">
          <Preferences />
        </div>

        <WorkoutForm setWorkouts={setWorkouts} />
        <WorkoutList workouts={workouts} />

        <footer>
          <p>
            {width < 600
              ? "📱 Mobile view"
              : "🖥️ Desktop view"}
          </p>
        </footer>
      </div>
    </div>
  );
}

function App() {
  return (
    <PreferencesProvider>
      <AppContent />
    </PreferencesProvider>
  );
}

export default App;
