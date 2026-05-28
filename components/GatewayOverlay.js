"use client";

import React, { useState, useEffect } from "react";
import { examOptions } from "@/data/universities";

export default function GatewayOverlay({
  isOpen,
  currentMode,
  activeExamFilter,
  onSelectLevel,
  onSelectExam,
  onBack,
  onClose,
  showCloseBtn,
}) {
  const [step, setStep] = useState(1);

  // Synchronize screen steps based on currentMode state
  useEffect(() => {
    if (!currentMode) {
      setStep(1);
    } else {
      setStep(2);
    }
  }, [currentMode, isOpen]);

  if (!isOpen) return null;

  const exams = currentMode ? examOptions[currentMode] : [];

  const getExamDesc = (value) => {
    let desc = "सभी उपलब्ध कोर्सेज दिखाएं (Show all available courses)";
    if (value === "CUET-UG") desc = "Common University Entrance Test (Undergrad)";
    if (value === "CUET-PG") desc = "Common University Entrance Test (Postgrad)";
    if (value === "JEE Main") desc = "For Engineering admissions (B.Tech)";
    if (value === "NIMCET") desc = "For MCA Admissions";
    if (value === "GATE") desc = "For Engineering Masters (M.Tech)";
    if (value === "CAT") desc = "For Management admissions (MBA)";
    return desc;
  };

  return (
    <div id="gateway-overlay" className="gateway-overlay active">
      <div className="gateway-card animate-fade-in">
        {showCloseBtn && (
          <button
            id="gateway-close-btn"
            className="gateway-close-btn"
            onClick={onClose}
            aria-label="Close Gateway"
            style={{ display: "flex" }}
          >
            <i className="ri-close-line"></i>
          </button>
        )}

        {/* Screen 1: Choose Level */}
        {step === 1 && (
          <div id="gateway-screen-1" className="gateway-screen active">
            <div className="gateway-header">
              <div
                className="logo-icon-box"
                style={{
                  margin: "0 auto 16px auto",
                  width: "64px",
                  height: "64px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  background: "transparent",
                  boxShadow: "none",
                }}
              >
                <img
                  src="/logo.png"
                  alt="UniPortal Logo"
                  style={{
                    width: "100%",
                    height: "100%",
                    borderRadius: "12px",
                    objectFit: "cover",
                    boxShadow: "0 8px 24px rgba(99, 102, 241, 0.3)",
                  }}
                />
              </div>
              <h2>Welcome to UniPortal</h2>
              <p>कृपया अपना कोर्स लेवल चुनें (Select Course Level):</p>
            </div>
            <div className="gateway-options-grid">
              <button
                className="gateway-option-card"
                onClick={() => onSelectLevel("ug")}
              >
                <i className="ri-book-open-fill"></i>
                <h3>Undergraduate (UG)</h3>
                <p>12वीं कक्षा के बाद प्रवेश (Admissions after Class 12th)</p>
                <span className="exam-list-preview">
                  Exams: CUET-UG, JEE Main, TNEA...
                </span>
              </button>
              <button
                className="gateway-option-card"
                onClick={() => onSelectLevel("pg")}
              >
                <i className="ri-award-fill"></i>
                <h3>Postgraduate (PG)</h3>
                <p>स्नातक के बाद प्रवेश (Admissions after Graduation)</p>
                <span className="exam-list-preview">
                  Exams: CUET-PG, NIMCET, GATE, CAT...
                </span>
              </button>
            </div>
          </div>
        )}

        {/* Screen 2: Choose Exam */}
        {step === 2 && currentMode && (
          <div id="gateway-screen-2" className="gateway-screen active">
            <div className="gateway-header">
              <button className="gateway-back-btn" onClick={onBack}>
                <i className="ri-arrow-left-line"></i> Back
              </button>
              <h2>Select Your Entrance Exam</h2>
              <p>
                आपने कौन-सी प्रवेश परीक्षा दी है? (Select the exam you appeared
                for):
              </p>
            </div>
            <div className="gateway-options-list" id="gateway-exams-list">
              {exams.map((exam) => (
                <button
                  key={exam.value}
                  className="gateway-list-btn"
                  onClick={() => onSelectExam(exam.value)}
                >
                  <div>
                    <span
                      style={{
                        display: "block",
                        fontSize: "1rem",
                        fontWeight: 700,
                      }}
                    >
                      {exam.label}
                    </span>
                    <span
                      style={{
                        fontSize: "0.75rem",
                        color: "var(--text-muted)",
                        fontWeight: 500,
                      }}
                    >
                      {getExamDesc(exam.value)}
                    </span>
                  </div>
                  <i className="ri-arrow-right-line"></i>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
