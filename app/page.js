"use client";

import React, { useState, useEffect } from "react";
import { universities } from "@/data/universities";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Deadlines from "@/components/Deadlines";
import Filters from "@/components/Filters";
import UniversityGrid from "@/components/UniversityGrid";
import AdmissionRoadmap from "@/components/AdmissionRoadmap";
import ResourcesHub from "@/components/ResourcesHub";
import DetailsModal from "@/components/DetailsModal";
import Footer from "@/components/Footer";
import GatewayOverlay from "@/components/GatewayOverlay";

export default function Home() {
  const [isInitialized, setIsInitialized] = useState(false);
  const [currentMode, setCurrentMode] = useState(null); // 'ug' | 'pg' | null
  const [activeExamFilter, setActiveExamFilter] = useState("");
  const [activeTypeFilter, setActiveTypeFilter] = useState("all");
  const [activeCourseFilter, setActiveCourseFilter] = useState(null);
  const [activeStateFilter, setActiveStateFilter] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [showStarredOnly, setShowStarredOnly] = useState(false);
  const [favoritedIds, setFavoritedIds] = useState([]);
  const [theme, setTheme] = useState("dark");
  const [selectedUniId, setSelectedUniId] = useState(null);
  const [gatewayOpen, setGatewayOpen] = useState(false);
  const [toast, setToast] = useState(null);

  // Sync settings and state on client mounting
  useEffect(() => {
    const mode = sessionStorage.getItem("uniportal_mode");
    const exam = sessionStorage.getItem("uniportal_exam") || "";
    const favs = JSON.parse(localStorage.getItem("uniportal_favorites") || "[]");
    const savedTheme = localStorage.getItem("uniportal_theme") || "dark";

    setCurrentMode(mode);
    setActiveExamFilter(exam);
    setFavoritedIds(favs);
    setTheme(savedTheme);
    document.documentElement.setAttribute("data-theme", savedTheme);

    if (!mode) {
      setGatewayOpen(true);
      document.body.style.overflow = "hidden";
    } else {
      setGatewayOpen(false);
      document.body.style.overflow = "";
    }

    setIsInitialized(true);
  }, []);

  // Toast auto-clear
  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 2800);
    return () => clearTimeout(timer);
  }, [toast]);

  const showToast = (message, type = "info") => {
    setToast({ message, type });
  };

  // Block right-click and inspection shortcuts to protect source code
  useEffect(() => {
    const handleContextMenu = (e) => {
      e.preventDefault();
      showToast("Security: Right-click is disabled on this portal.", "warning");
    };

    const handleKeyDown = (e) => {
      // Prevent F12, Ctrl+Shift+I, Ctrl+Shift+J, Ctrl+U
      if (
        e.key === "F12" ||
        (e.ctrlKey && e.shiftKey && (e.key === "I" || e.key === "i" || e.key === "J" || e.key === "j")) ||
        (e.ctrlKey && (e.key === "U" || e.key === "u"))
      ) {
        e.preventDefault();
        showToast("Security: Inspection shortcuts are disabled.", "warning");
      }
    };

    document.addEventListener("contextmenu", handleContextMenu);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("contextmenu", handleContextMenu);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  // Onboarding handlers
  const handleSelectLevel = (level) => {
    setCurrentMode(level);
  };

  const handleSelectExam = (exam) => {
    setActiveExamFilter(exam);
    sessionStorage.setItem("uniportal_mode", currentMode);
    sessionStorage.setItem("uniportal_exam", exam);
    setGatewayOpen(false);
    document.body.style.overflow = "";

    // Auto-select corresponding course pill
    if (exam === "JEE Main") setActiveCourseFilter("B.Tech");
    else if (exam === "NIMCET") setActiveCourseFilter("MCA");
    else if (exam === "GATE") setActiveCourseFilter("M.Tech");
    else if (exam === "CAT") setActiveCourseFilter("MBA");
    else setActiveCourseFilter(null);
  };

  const handleBackToLevel = () => {
    setCurrentMode(null);
  };

  const handleCloseGateway = () => {
    setGatewayOpen(false);
    document.body.style.overflow = "";
  };

  const handleTriggerGateway = () => {
    setGatewayOpen(true);
    document.body.style.overflow = "hidden";
  };

  // Sticky Header Toggle options
  const handleToggleMode = (level) => {
    setCurrentMode(level);
    setActiveExamFilter("");
    sessionStorage.setItem("uniportal_mode", level);
    sessionStorage.setItem("uniportal_exam", "");
    setActiveCourseFilter(null);
  };

  const handleToggleExam = (exam) => {
    setActiveExamFilter(exam);
    sessionStorage.setItem("uniportal_exam", exam);

    // Auto-select corresponding course pill
    if (exam === "JEE Main") setActiveCourseFilter("B.Tech");
    else if (exam === "NIMCET") setActiveCourseFilter("MCA");
    else if (exam === "GATE") setActiveCourseFilter("M.Tech");
    else if (exam === "CAT") setActiveCourseFilter("MBA");
    else setActiveCourseFilter(null);
  };

  const handleToggleTheme = () => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
    localStorage.setItem("uniportal_theme", nextTheme);
    document.documentElement.setAttribute("data-theme", nextTheme);
  };

  // Cards / Details modal interactions
  const handleToggleStar = (uniId) => {
    let nextFavs;
    if (favoritedIds.includes(uniId)) {
      nextFavs = favoritedIds.filter((id) => id !== uniId);
      showToast("Removed from Favorites", "info");
    } else {
      nextFavs = [...favoritedIds, uniId];
      showToast("Added to Favorites!", "success");
    }
    setFavoritedIds(nextFavs);
    localStorage.setItem("uniportal_favorites", JSON.stringify(nextFavs));
  };

  const handleCopyLink = (url) => {
    navigator.clipboard
      .writeText(url)
      .then(() => showToast("Direct Registration Link Copied!", "success"))
      .catch(() => showToast("Could not copy link", "error"));
  };

  const handleOpenModal = (uniId) => {
    setSelectedUniId(uniId);
    document.body.style.overflow = "hidden";
  };

  const handleCloseModal = () => {
    setSelectedUniId(null);
    document.body.style.overflow = "";
  };

  // Course pills selection
  const handleToggleCourse = (courseName) => {
    if (activeCourseFilter === courseName) {
      setActiveCourseFilter(null);
    } else {
      setActiveCourseFilter(courseName);
    }
  };

  // Reset all dashboard filters
  const handleClearFilters = () => {
    setActiveCourseFilter(null);
    setActiveStateFilter("");
    setSearchQuery("");
    setShowStarredOnly(false);
    setActiveExamFilter("");
    sessionStorage.setItem("uniportal_exam", "");
    showToast("Filters Cleared", "info");
  };

  // Loader / Hydration Shield
  if (!isInitialized) {
    return (
      <div
        style={{
          display: "flex",
          height: "100vh",
          alignItems: "center",
          justifyContent: "center",
          background: "var(--bg-primary, #0B0F19)",
          color: "var(--text-primary, #FFFFFF)",
          fontFamily: "system-ui",
        }}
      >
        <div style={{ textAlign: "center" }}>
          <i
            className="ri-loader-4-line ri-spin"
            style={{ fontSize: "2.5rem", color: "var(--accent-indigo, #6366F1)" }}
          ></i>
          <h3 style={{ marginTop: "16px", fontWeight: 600 }}>
            Loading Admissions Hub...
          </h3>
        </div>
      </div>
    );
  }

  // Filter calculations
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

  const matchedUnis = universities.filter((uni) =>
    uni.courses.some(
      (c) =>
        levelExamList.includes(c.exam) ||
        (currentMode === "ug" && c.exam.includes("UG")) ||
        (currentMode === "pg" && c.exam.includes("PG"))
    )
  );

  const stats = {
    total: matchedUnis.length,
    open: matchedUnis.filter((u) => u.status === "open").length,
    starred: favoritedIds.length,
  };

  const availableStates = [
    ...new Set(matchedUnis.map((u) => u.state)),
  ].sort();

  const filteredUnis = matchedUnis.filter((uni) => {
    const matchesType =
      activeTypeFilter === "all" || uni.type === activeTypeFilter;

    const matchesSearch =
      searchQuery === "" ||
      uni.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      uni.shortName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      uni.state.toLowerCase().includes(searchQuery.toLowerCase()) ||
      uni.courses.some(
        (c) =>
          c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          c.exam.toLowerCase().includes(searchQuery.toLowerCase())
      );

    const matchesState =
      activeStateFilter === "" || uni.state === activeStateFilter;

    const matchesFav = !showStarredOnly || favoritedIds.includes(uni.id);

    const matchesExam =
      activeExamFilter === "" || uni.courses.some((c) => c.exam.includes(activeExamFilter));

    const matchesCourse =
      !activeCourseFilter ||
      uni.courses.some((c) => c.name === activeCourseFilter);

    return (
      matchesType &&
      matchesSearch &&
      matchesState &&
      matchesFav &&
      matchesExam &&
      matchesCourse
    );
  });

  const selectedUni = universities.find((u) => u.id === selectedUniId);

  return (
    <>
      {/* Onboarding Gateway Screen */}
      <GatewayOverlay
        isOpen={gatewayOpen}
        currentMode={currentMode}
        activeExamFilter={activeExamFilter}
        onSelectLevel={handleSelectLevel}
        onSelectExam={handleSelectExam}
        onBack={handleBackToLevel}
        onClose={handleCloseGateway}
        showCloseBtn={!!currentMode}
      />

      {/* Sticky Header Section */}
      <Header
        currentMode={currentMode}
        activeExamFilter={activeExamFilter}
        stats={stats}
        theme={theme}
        onToggleMode={handleToggleMode}
        onToggleExam={handleToggleExam}
        onChangePath={handleTriggerGateway}
        onToggleTheme={handleToggleTheme}
      />

      {/* Hero Header Section */}
      <Hero />

      {/* Dashboard container */}
      <main className="container">
        {/* Countdowns grid */}
        <Deadlines currentMode={currentMode} />

        {/* Dashboard filter selectors */}
        <Filters
          currentMode={currentMode}
          activeTypeFilter={activeTypeFilter}
          searchQuery={searchQuery}
          activeStateFilter={activeStateFilter}
          showStarredOnly={showStarredOnly}
          activeCourseFilter={activeCourseFilter}
          availableStates={availableStates}
          onChangeType={setActiveTypeFilter}
          onChangeSearch={setSearchQuery}
          onChangeState={setActiveStateFilter}
          onChangeFavOnly={setShowStarredOnly}
          onChangeCourse={handleToggleCourse}
          onClearFilters={handleClearFilters}
        />

        {/* Colleges Grid list */}
        <section className="directory-section">
          <UniversityGrid
            filteredUnis={filteredUnis}
            currentMode={currentMode}
            activeExamFilter={activeExamFilter}
            favoritedIds={favoritedIds}
            onToggleStar={handleToggleStar}
            onOpenModal={handleOpenModal}
            onCopyLink={handleCopyLink}
          />
        </section>

        {/* Informative timeline roadmap */}
        <AdmissionRoadmap currentMode={currentMode} />

        {/* Resources downloads section */}
        <ResourcesHub currentMode={currentMode} />
      </main>

      {/* Information popup modal */}
      {selectedUni && (
        <DetailsModal
          uni={selectedUni}
          currentMode={currentMode}
          activeExamFilter={activeExamFilter}
          onClose={handleCloseModal}
        />
      )}

      {/* Page footer */}
      <Footer />

      {/* Toast Alert popup */}
      {toast && (
        <div className={`toast toast-${toast.type} animate-slide-up`}>
          <i
            className={
              toast.type === "success"
                ? "ri-checkbox-circle-line"
                : "ri-information-line"
            }
          ></i>
          <span>{toast.message}</span>
        </div>
      )}
    </>
  );
}
