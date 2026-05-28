import "./globals.css";

export const metadata = {
  title: "Central & State Universities Admission Portal 2026",
  description:
    "Find official websites, registration portal links, helpline numbers, and course-wise filters for all Central and State Universities of India. Customize by UG/PG and entrance exams like CUET, JEE, NIMCET, GATE, CAT.",
  keywords:
    "Central Universities, State Universities, Registration Links, CUET 2026, JEE Main, NIMCET, GATE, CAT, Course Filters, University Database India",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="dark">
      <head>
        {/* Remixicon Icon Pack CDN */}
        <link
          href="https://cdn.jsdelivr.net/npm/remixicon@4.2.0/fonts/remixicon.css"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
