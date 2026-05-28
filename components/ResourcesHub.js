import React from "react";

export default function ResourcesHub({ currentMode }) {
  const resources =
    currentMode === "ug"
      ? [
          {
            icon: "ri-file-text-line",
            title: "CUET UG Syllabus Booklet",
            desc: "विषय-वार आधिकारिक सिलेबस डाउनलोड करें ताकि आप परीक्षा के लिए सही टॉपिक्स पढ़ सकें।",
            url: "https://cuetug.ntaonline.in/",
          },
          {
            icon: "ri-file-list-3-line",
            title: "JEE Main PYQs papers",
            desc: "पिछले वर्षों के प्रश्न-पत्रों को हल करके परीक्षा के पैटर्न और कठिनाई स्तर को समझें।",
            url: "https://nta.ac.in/Downloads",
          },
          {
            icon: "ri-question-answer-line",
            title: "UG Admissions FAQ",
            desc: "सीट रिजर्वेशन, डोमेन सब्जेक्ट मैपिंग, और काउंसलिंग प्रक्रियाओं से जुड़े सभी सामान्य सवालों के जवाब यहाँ देखें।",
            url: "https://www.ugc.gov.in",
          },
        ]
      : [
          {
            icon: "ri-file-text-line",
            title: "CUET PG Syllabus Sheet",
            desc: "स्नातकोत्तर परीक्षा (Postgrad) के विषयों का पाठ्यक्रम और टेस्ट-कोड गाइड यहाँ से प्राप्त करें।",
            url: "https://pgcuet.samarth.ac.in/",
          },
          {
            icon: "ri-file-list-3-line",
            title: "NIMCET & GATE Old Papers",
            desc: "विगत वर्षों के कंप्यूटर एप्लीकेशन और तकनीकी परीक्षा पेपर्स हल करें।",
            url: "https://www.nimcet.in",
          },
          {
            icon: "ri-question-answer-line",
            title: "PG Counselling Guideline",
            desc: "सीसीएमटी (CCMT), निमसेट काउंसलिंग, और गेट स्कोर कार्ड के उपयोग से जुड़े नियम पढ़ें।",
            url: "https://www.ugc.gov.in",
          },
        ];

  return (
    <section className="resources-section">
      <div className="section-header">
        <h2>
          <i className="ri-folder-download-line text-gradient"></i> Important
          Resources Hub
        </h2>
        <p>एडमिशन की तैयारियों को आसान बनाने के लिए आधिकारिक डॉक्यूमेंट्स डाउनलोड करें:</p>
      </div>

      <div className="resources-grid" id="resources-grid-container">
        {resources.map((r, i) => (
          <div key={i} className="resource-card">
            <div>
              <div className="resource-icon">
                <i className={r.icon}></i>
              </div>
              <h3>{r.title}</h3>
              <p>{r.desc}</p>
            </div>
            <a
              href={r.url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
            >
              <i className="ri-external-link-line"></i> Visit Portal
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
