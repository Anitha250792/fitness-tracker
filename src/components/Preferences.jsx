import React, { useContext } from "react";
import { PreferencesContext } from "../context/PreferencesContext";

export default function Preferences() {
  const { preferences, setPreferences } = useContext(PreferencesContext);

  return (
    <div className="preferences">
      <h3>Preferences</h3>
      <label>
        Theme:
        <select
          value={preferences.theme}
          onChange={(e) => setPreferences({ ...preferences, theme: e.target.value })}
        >
          <option value="light">Light</option>
          <option value="dark">Dark</option>
        </select>
      </label>
      <label>
        Units:
        <select
          value={preferences.units}
          onChange={(e) => setPreferences({ ...preferences, units: e.target.value })}
        >
          <option value="metric">Metric (kg/km)</option>
          <option value="imperial">Imperial (lbs/miles)</option>
        </select>
      </label>
    </div>
  );
}
