"use client";

import React, { useState, useEffect } from "react";

function DeadlineTimer({ targetTime }) {
  const [timeLeft, setTimeLeft] = useState(null);

  useEffect(() => {
    function calculateTime() {
      const now = Date.now();
      const distance = targetTime - now;

      if (distance < 0) {
        return null; // Completed
      }

      const days = Math.floor(distance / (1000 * 60 * 60 * 24));
      const hours = Math.floor(
        (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
      );
      const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((distance % (1000 * 60)) / 1000);

      return { days, hours, minutes, seconds };
    }

    // Set initial value
    setTimeLeft(calculateTime());

    const interval = setInterval(() => {
      setTimeLeft(calculateTime());
    }, 1000);

    return () => clearInterval(interval);
  }, [targetTime]);

  if (timeLeft === null) {
    return (
      <span
        className="expired"
        style={{
          fontSize: "0.8rem",
          fontWeight: 700,
          color: "var(--status-closed-text)",
        }}
      >
        Completed
      </span>
    );
  }

  return (
    <div className="countdown-box">
      <div className="countdown-unit">
        <span className="num">{timeLeft.days}</span>
        <span className="lbl">d</span>
      </div>
      <div className="countdown-unit">
        <span className="num">{timeLeft.hours}</span>
        <span className="lbl">h</span>
      </div>
      <div className="countdown-unit">
        <span className="num">{timeLeft.minutes}</span>
        <span className="lbl">m</span>
      </div>
      <div className="countdown-unit">
        <span className="num">{timeLeft.seconds}</span>
        <span className="lbl">s</span>
      </div>
    </div>
  );
}

export default function Deadlines({ currentMode }) {
  let deadlines = [];
  if (currentMode === "ug") {
    deadlines = [
      {
        title: "CUET UG 2026 Exam Window",
        dateLabel: "Ongoing: 15 - 31 May 2026",
        targetTime: "ongoing",
      },
      {
        title: "JoSAA 2026 Choice Filling",
        dateLabel: "Starts: 2 June 2026",
        targetTime: new Date("2026-06-02T10:00:00").getTime(),
      },
      {
        title: "DU CSAS UG Registrations",
        dateLabel: "Starts: Early June 2026",
        targetTime: new Date("2026-06-05T10:00:00").getTime(),
      },
      {
        title: "IPU CET UG Counselling",
        dateLabel: "Starts: 15 June 2026",
        targetTime: new Date("2026-06-15T10:00:00").getTime(),
      },
    ];
  } else {
    deadlines = [
      {
        title: "CCMT 2026 M.Tech Registration",
        dateLabel: "Last Date: 5 June 2026",
        targetTime: new Date("2026-06-05T23:59:00").getTime(),
      },
      {
        title: "NIMCET 2026 MCA Exam",
        dateLabel: "Exam Date: 6 June 2026",
        targetTime: new Date("2026-06-06T14:00:00").getTime(),
      },
      {
        title: "DU CSAS PG Counselling",
        dateLabel: "Last Date: 7 June 2026",
        targetTime: new Date("2026-06-07T23:59:00").getTime(),
      },
      {
        title: "GATE 2026 Counselling (COAP)",
        dateLabel: "Portal Open Now",
        targetTime: "ongoing",
      },
    ];
  }

  return (
    <section className="dates-panel">
      <h2>
        <i className="ri-calendar-todo-line text-gradient"></i> Important
        Deadlines & Countdowns
      </h2>
      <div className="dates-grid" id="deadlines-grid-container">
        {deadlines.map((dl, index) => (
          <div key={index} className="date-card">
            <div>
              <div className="date-card-title">{dl.title}</div>
              <div className="date-val">{dl.dateLabel}</div>
            </div>
            {dl.targetTime === "ongoing" ? (
              <div
                className="status-badge status-open"
                style={{
                  fontSize: "0.8rem",
                  fontWeight: 700,
                  padding: "6px 12px",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "6px",
                  borderRadius: "12px",
                  marginTop: "4px",
                  alignSelf: "flex-start",
                }}
              >
                <span className="pulse-indicator"></span>Active / Open
              </div>
            ) : (
              <DeadlineTimer targetTime={dl.targetTime} />
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
