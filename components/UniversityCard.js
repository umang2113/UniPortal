"use client";

import React from "react";

export default function UniversityCard({
  uni,
  currentMode,
  activeExamFilter,
  isStarred,
  onToggleStar,
  onOpenModal,
  onCopyLink,
}) {
  let statusText = "Open";
  let statusClass = "status-open";
  if (uni.status === "closed") {
    statusText = "Closed";
    statusClass = "status-closed";
  } else if (uni.status === "upcoming") {
    statusText = "Upcoming";
    statusClass = "status-upcoming";
  }

  // Filter courses based on mode
  const levelExamList =
    currentMode === "ug"
      ? [
          "CUET-UG",
          "JEE Main",
          "JEE Advanced",
          "AMU Test",
          "JMI Test/CUET",
          "TNEA",
          "WBJEE",
          "IPU CET / CUET",
          "MU Admission",
          "CUET-UG / JMI Test",
          "CUET-UG / AMU Test",
          "Pharmacy Test",
          "BCA Test",
          "Pharmacy",
        ]
      : [
          "CUET-PG",
          "NIMCET",
          "GATE",
          "CAT",
          "TANCET",
          "UGC-NET",
          "AMU Entrance Test",
          "JMI Entrance Test",
          "JU Test",
          "SPPU OEE",
          "CPGET",
          "MH-CET Law",
          "MAH-MBA-CET",
          "MAH-MCA-CET",
          "TS ICET",
          "TS LAWCET",
          "MAH-CET",
          "CAT/CUET-PG",
          "GATE/JMI",
          "JMI Test",
          "AMU Test",
          "NIMCET / IPU CET",
          "CAT / CMAT",
          "CLAT UG",
          "IPU PET",
          "WBJECA",
          "WBJECA / WBJEE",
        ];

  const filteredCourses = uni.courses.filter(
    (c) =>
      levelExamList.includes(c.exam) ||
      (currentMode === "ug" && c.exam.includes("UG")) ||
      (currentMode === "pg" && c.exam.includes("PG"))
  );

  const displayedCourses = filteredCourses.slice(0, 4);
  const extraCount = filteredCourses.length - 4;

  const typeText =
    uni.type === "central" ? "Central University" : "State University";
  const typeBadgeClass =
    uni.type === "central" ? "badge-central" : "badge-state";

  const registrationLink =
    currentMode === "ug" ? uni.ugAdmissionUrl : uni.pgAdmissionUrl;

  return (
    <div className="university-card card-glow animate-fade-in">
      <div className="card-header">
        <div className={`logo-container bg-gradient-to-r ${uni.colorGradient}`}>
          {uni.shortName}
        </div>
        <button
          className={`star-btn ${isStarred ? "starred" : ""}`}
          onClick={(e) => {
            e.stopPropagation();
            onToggleStar(uni.id);
          }}
          aria-label="Favorite University"
        >
          <i className={isStarred ? "ri-star-fill" : "ri-star-line"}></i>
        </button>
      </div>

      <div className="card-body">
        <div className="status-row">
          <span className="badge state-badge">
            <i className="ri-map-pin-line"></i> {uni.state}
          </span>
          <span className={`badge status-badge ${statusClass}`}>
            <span className="pulse-indicator"></span>
            {statusText}
          </span>
        </div>
        <div style={{ marginBottom: "8px" }}>
          <span
            className={`badge ${typeBadgeClass}`}
            style={{
              fontSize: "0.7rem",
              fontWeight: 700,
              textTransform: "uppercase",
            }}
          >
            {typeText}
          </span>
        </div>
        <h3 className="uni-name">{uni.name}</h3>
        <p className="uni-desc">{uni.description.substring(0, 110)}...</p>

        <div className="course-tags-container">
          {displayedCourses.map((c, i) => {
            const isTargetExam =
              activeExamFilter !== "" && c.exam.includes(activeExamFilter);
            const styleHighlight = isTargetExam
              ? {
                  borderColor: "var(--accent-indigo)",
                  background: "rgba(99, 102, 241, 0.12)",
                  color: "var(--text-primary)",
                  fontWeight: 700,
                }
              : {};
            return (
              <span
                key={i}
                className="badge course-badge"
                style={styleHighlight}
                title={`Exam: ${c.exam}`}
              >
                {c.name}{" "}
                <small style={{ opacity: 0.75, fontSize: "0.65rem" }}>
                  ({c.exam})
                </small>
              </span>
            );
          })}

          {extraCount > 0 && (
            <span
              className="badge course-badge extra-badge"
              title="Click 'More Info' to view all courses"
              onClick={onOpenModal}
              style={{ cursor: "pointer" }}
            >
              +{extraCount} More
            </span>
          )}
        </div>
      </div>

      <div className="card-footer">
        <button
          className="btn btn-secondary btn-icon"
          onClick={() => onCopyLink(registrationLink)}
          title="Copy Direct Application Link"
        >
          <i className="ri-share-forward-line"></i> Copy Link
        </button>
        <button className="btn btn-secondary" onClick={onOpenModal}>
          More Info
        </button>
        <a
          href={registrationLink}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-primary"
          style={{ flexGrow: 1, justifyContent: center }}
        >
          Register <i className="ri-arrow-right-up-line"></i>
        </a>
      </div>
    </div>
  );
}

// Support center alignment without undefined variable issues
const center = "center";
