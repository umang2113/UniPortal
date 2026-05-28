"use client";

import React from "react";

export default function Filters({
  currentMode,
  activeTypeFilter,
  searchQuery,
  activeStateFilter,
  showStarredOnly,
  activeCourseFilter,
  availableStates,
  onChangeType,
  onChangeSearch,
  onChangeState,
  onChangeFavOnly,
  onChangeCourse,
  onClearFilters,
}) {
  const pills =
    currentMode === "ug"
      ? [
          { name: "B.Tech", label: "B.Tech (Engg)" },
          { name: "B.Sc", label: "B.Sc (Science)" },
          { name: "B.A", label: "B.A (Arts)" },
          { name: "B.Com", label: "B.Com (Commerce)" },
          { name: "BBA", label: "BBA (Management)" },
          { name: "BCA", label: "BCA (Computers)" },
          { name: "Agriculture", label: "Agriculture" },
          { name: "Pharmacy", label: "Pharmacy" },
        ]
      : [
          { name: "M.Tech", label: "M.Tech" },
          { name: "M.Sc", label: "M.Sc" },
          { name: "M.A", label: "M.A" },
          { name: "M.Com", label: "M.Com" },
          { name: "MBA", label: "MBA (Management)" },
          { name: "MCA", label: "MCA (Computers)" },
          { name: "Law", label: "Law (LLB/LLM)" },
          { name: "Ph.D", label: "Ph.D / Research" },
        ];

  return (
    <section className="filters-panel">
      {/* University Type Tabs */}
      <div className="type-filter-wrap">
        <button
          className={`type-tab ${activeTypeFilter === "all" ? "active" : ""}`}
          onClick={() => onChangeType("all")}
        >
          <i className="ri-global-line"></i> All Universities
        </button>
        <button
          className={`type-tab ${
            activeTypeFilter === "central" ? "active" : ""
          }`}
          onClick={() => onChangeType("central")}
        >
          <i className="ri-government-line"></i> Central Universities
        </button>
        <button
          className={`type-tab ${activeTypeFilter === "state" ? "active" : ""}`}
          onClick={() => onChangeType("state")}
        >
          <i className="ri-building-4-line"></i> State Universities
        </button>
      </div>

      <div className="search-filter-row">
        <div className="search-input-wrap">
          <i className="ri-search-line"></i>
          <input
            type="text"
            id="search-input"
            className="form-control"
            placeholder="Search by name, state, or course (e.g., 'Delhi', 'B.Tech')..."
            value={searchQuery}
            onChange={(e) => onChangeSearch(e.target.value)}
          />
        </div>

        <select
          id="state-select"
          className="select-control"
          aria-label="Filter by Indian State"
          value={activeStateFilter}
          onChange={(e) => onChangeState(e.target.value)}
        >
          <option value="">All States / UTs</option>
          {availableStates.map((state) => (
            <option key={state} value={state}>
              {state}
            </option>
          ))}
        </select>

        <div
          style={{
            display: "flex",
            gap: "16px",
            alignItems: "center",
            justifyContent: "flex-end",
          }}
        >
          <div className="toggle-fav-wrap">
            <input
              type="checkbox"
              id="fav-toggle"
              className="checkbox-custom"
              checked={showStarredOnly}
              onChange={(e) => onChangeFavOnly(e.target.checked)}
            />
            <label htmlFor="fav-toggle" className="checkbox-label">
              My Favorites
            </label>
          </div>
        </div>
      </div>

      <div className="pills-container-wrap">
        <div className="pills-container" id="course-filters-container">
          {pills.map((pill) => (
            <button
              key={pill.name}
              className={`course-pill ${
                activeCourseFilter === pill.name ? "active" : ""
              }`}
              onClick={() => onChangeCourse(pill.name)}
            >
              {pill.label}
            </button>
          ))}
        </div>

        <button
          className="btn btn-secondary"
          id="reset-filters-btn"
          onClick={onClearFilters}
        >
          <i className="ri-refresh-line"></i> Clear
        </button>
      </div>
    </section>
  );
}
