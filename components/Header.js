"use client";

import React from "react";
import { examOptions } from "@/data/universities";

export default function Header({
  currentMode,
  activeExamFilter,
  stats,
  theme,
  onToggleMode,
  onToggleExam,
  onChangePath,
  onToggleTheme,
}) {
  const exams = currentMode ? examOptions[currentMode] : [];

  return (
    <header className="header-glass">
      <div className="container header-container">
        <div className="logo-wrap" style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <img src="/logo.png" alt="UniPortal Logo" style={{ width: "36px", height: "36px", borderRadius: "8px", objectFit: "cover" }} />
          <div className="logo-text">UniPortal</div>
        </div>

        <div className="header-actions">
          {/* Level Switcher Toggle Slider */}
          <div className="mode-switch-container">
            <button
              className={`mode-btn ${currentMode === "ug" ? "active" : ""}`}
              id="mode-ug-btn"
              onClick={() => onToggleMode("ug")}
            >
              UG
            </button>
            <button
              className={`mode-btn ${currentMode === "pg" ? "active" : ""}`}
              id="mode-pg-btn"
              onClick={() => onToggleMode("pg")}
            >
              PG
            </button>
          </div>

          {/* Entrance Exam Dropdown */}
          {currentMode && (
            <select
              id="header-exam-select"
              className="select-control header-select"
              aria-label="Select Entrance Exam"
              value={activeExamFilter}
              onChange={(e) => onToggleExam(e.target.value)}
            >
              {exams.map((exam) => (
                <option key={exam.value} value={exam.value}>
                  {exam.label}
                </option>
              ))}
            </select>
          )}

          {/* Change Level/Exam Trigger Button */}
          <button
            className="btn btn-secondary header-change-path-btn"
            onClick={onChangePath}
            title="Change Level or Exam Settings"
            style={{
              padding: "6px 12px",
              fontSize: "0.8rem",
              borderRadius: "20px",
              display: "inline-flex",
              alignItems: "center",
              gap: "4px",
            }}
          >
            <i className="ri-settings-3-line"></i> Path
          </button>

          <div className="stats-summary">
            <div className="stat-item">
              Total: <span id="stat-total">{stats.total}</span>
            </div>
            <div className="stat-item">
              Open: <span id="stat-open">{stats.open}</span>
            </div>
            <div className="stat-item">
              Starred: <span id="stat-favs">{stats.starred}</span>
            </div>
          </div>

          <button
            id="theme-toggle-btn"
            className="icon-btn"
            aria-label="Toggle Dark/Light Mode"
            title="Change Theme"
            onClick={onToggleTheme}
          >
            <i className={theme === "dark" ? "ri-sun-line" : "ri-moon-line"}></i>
          </button>
        </div>
      </div>
    </header>
  );
}
