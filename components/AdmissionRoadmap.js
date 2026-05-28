import React from "react";

export default function AdmissionRoadmap({ currentMode }) {
  const steps =
    currentMode === "ug"
      ? [
          {
            num: 1,
            title: "Form Registration",
            desc: "NTA की वेबसाइट पर जाकर CUET-UG या JEE Main का फॉर्म भरें और यूनिवर्सिटीज़ चुनें।",
          },
          {
            num: 2,
            title: "Appear for Exam",
            desc: "12वीं क्लास के सिलेबस पर आधारित डोमेन टेस्ट और लैंग्वेज पेपर्स की परीक्षा दें।",
          },
          {
            num: 3,
            title: "Check Answer Key",
            desc: "परीक्षा के बाद जारी आंसर-की चेक करें और आवश्यक होने पर ऑब्जेक्शन दर्ज करें।",
          },
          {
            num: 4,
            title: "Scorecard Out",
            desc: "आधिकारिक NTA स्कोरकार्ड डाउनलोड करें (जिसमें पर्सेटाइल और नॉर्मलाइज्ड स्कोर होगा)।",
          },
          {
            num: 5,
            title: "Apply for Counselling",
            desc: "यूनिवर्सिटीज के अलग काउंसलिंग पोर्टल्स (जैसे DU CSAS UG, JoSAA) पर प्रेफरेंस भरें।",
          },
          {
            num: 6,
            title: "Seat Allocation",
            desc: "दस्तावेज वेरिफिकेशन पूरा करें और कॉलेज फीस भरकर अपनी सीट लॉक करें।",
          },
        ]
      : [
          {
            num: 1,
            title: "Exam Registration",
            desc: "CUET-PG, NIMCET, GATE, या CAT जैसी प्रवेश परीक्षाओं का रजिस्ट्रेशन फॉर्म भरें।",
          },
          {
            num: 2,
            title: "Appear for Exam",
            desc: "ग्रेजुएशन स्तर और विशिष्ट विषय (Subject Specific) सिलेबस पर आधारित परीक्षा दें।",
          },
          {
            num: 3,
            title: "Cut-offs Analysis",
            desc: "विभिन्न यूनिवर्सिटीज और परीक्षाओं के कट-ऑफ रैंक्स तथा परसेंटाइल का विश्लेषण करें।",
          },
          {
            num: 4,
            title: "GATE Score / Rank",
            desc: "अपना फाइनल रिजल्ट कार्ड और ऑल इंडिया रैंक (AIR) डाउनलोड करें।",
          },
          {
            num: 5,
            title: "Counselling Portal",
            desc: "यूनिवर्सिटी पीजी पोर्टल्स (जैसे DU CSAS PG, NIMCET, CCMT) पर प्रेफरेंस चॉइस लॉक करें।",
          },
          {
            num: 6,
            title: "Document Verification",
            desc: "ग्रेजुएशन की डिग्री वेरीफाई करवाएं और एडमिशन फीस भरकर सीट फ्रीज करें।",
          },
        ];

  return (
    <section className="guide-section">
      <div className="section-header">
        <h2>
          <i className="ri-compass-3-line text-gradient"></i> Step-by-Step
          Admission Roadmap
        </h2>
        <p>प्रवेश परीक्षा से लेकर अंतिम कॉलेज एडमिशन तक की आसान 6-चरण प्रक्रिया:</p>
      </div>

      <div className="guide-timeline" id="guide-timeline-container">
        {steps.map((s) => (
          <div key={s.num} className="guide-step">
            <div className="step-num">{s.num}</div>
            <h3>{s.title}</h3>
            <p>{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
