"use client";

import React from "react";

export default function DetailsModal({
  uni,
  currentMode,
  activeExamFilter,
  onClose,
}) {
  if (!uni) return null;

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

  const typeText =
    uni.type === "central"
      ? "Central University (केंद्रीय विश्वविद्यालय)"
      : "State University (राज्य विश्वविद्यालय)";
  const modeLabelText =
    currentMode === "ug" ? "Undergraduate (UG)" : "Postgraduate (PG)";
  const registrationLink =
    currentMode === "ug" ? uni.ugAdmissionUrl : uni.pgAdmissionUrl;

  return (
    <div className="modal-overlay active" id="uni-modal" onClick={onClose}>
      <div
        className="modal-content-wrapper"
        id="modal-dynamic-content"
        onClick={(e) => e.stopPropagation()}
      >
        <div className={`modal-header-section bg-gradient-to-r ${uni.colorGradient}`}>
          <div className="modal-header-main">
            <span className="modal-short-name">{uni.shortName}</span>
            <span
              className="modal-short-name"
              style={{ background: "rgba(0,0,0,0.15)", marginLeft: "8px" }}
            >
              {modeLabelText}
            </span>
            <h2>{uni.name}</h2>
            <p>
              <i className="ri-map-pin-line"></i> {uni.state}, India |{" "}
              <strong>{typeText}</strong>
            </p>
          </div>
        </div>

        <div className="modal-body-section">
          <div className="modal-description-box">
            <h3>About University</h3>
            <p>{uni.description}</p>
          </div>

          <div className="modal-grid">
            <div className="modal-grid-left">
              <h3>Available {modeLabelText} Courses & Exams</h3>
              <div className="course-tags-container" style={{ gap: "8px" }}>
                {filteredCourses.map((c, i) => {
                  const isTargetExam =
                    activeExamFilter !== "" &&
                    c.exam.includes(activeExamFilter);
                  const styleHighlight = isTargetExam
                    ? {
                        borderColor: "var(--accent-indigo)",
                        background: "rgba(99, 102, 241, 0.12)",
                        color: "var(--text-primary)",
                      }
                    : {};
                  return (
                    <span
                      key={i}
                      className="badge course-badge"
                      style={{
                        padding: "6px 12px",
                        marginBottom: "4px",
                        ...styleHighlight,
                      }}
                      title={`Exam: ${c.exam}`}
                    >
                      {c.name}{" "}
                      <strong
                        style={{
                          color: "var(--accent-indigo)",
                          marginLeft: "4px",
                        }}
                      >
                        ({c.exam})
                      </strong>
                    </span>
                  );
                })}
              </div>

              <h3 style={{ marginTop: "24px" }}>Admission Entrance Requirements</h3>
              <p
                style={{
                  fontSize: "0.95rem",
                  lineHeight: "1.6",
                  color: "var(--text-muted)",
                }}
              >
                इस विश्वविद्यालय में {modeLabelText} स्तर पर प्रवेश के लिए ऊपर
                कोर्सेज के साथ दी गई परीक्षाओं (जैसे JEE Main, NIMCET, CUET-UG,
                TANCET या विश्वविद्यालय प्रवेश परीक्षा) में बैठना आवश्यक है।
              </p>
            </div>

            <div className="modal-grid-right">
              <h3>Admission Support & Helplines</h3>
              <ul className="helpline-list">
                <li>
                  <i className="ri-phone-fill"></i>
                  <div>
                    <span className="label">Phone Support</span>
                    <span className="value">{uni.helpline.phone}</span>
                  </div>
                </li>
                <li>
                  <i className="ri-mail-fill"></i>
                  <div>
                    <span className="label">Email Address</span>
                    <span className="value">{uni.helpline.email}</span>
                  </div>
                </li>
                <li>
                  <i className="ri-global-line"></i>
                  <div>
                    <span className="label">Official Website</span>
                    <a
                      href={uni.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="value link-hover"
                    >
                      {uni.website.replace("https://", "").replace("http://", "")}{" "}
                      <i className="ri-arrow-right-up-line"></i>
                    </a>
                  </div>
                </li>
                <li>
                  <i className="ri-user-settings-fill"></i>
                  <div>
                    <span className="label">Admissions Helpdesk</span>
                    <a
                      href={uni.helpline.helpdesk}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="value link-hover"
                    >
                      Support Portal <i className="ri-arrow-right-up-line"></i>
                    </a>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="modal-footer-section" style={{ gap: "10px" }}>
          <button className="btn btn-secondary" onClick={onClose}>
            Close
          </button>
          <a
            href={registrationLink}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
          >
            Go to Registration Portal <i className="ri-arrow-right-up-line"></i>
          </a>
        </div>
      </div>
    </div>
  );
}
