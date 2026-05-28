"use client";

import React from "react";
import UniversityCard from "./UniversityCard";

export default function UniversityGrid({
  filteredUnis,
  currentMode,
  activeExamFilter,
  favoritedIds,
  onToggleStar,
  onOpenModal,
  onCopyLink,
}) {
  if (filteredUnis.length === 0) {
    return (
      <div className="empty-state">
        <i className="ri-search-line"></i>
        <h3>No Universities Found</h3>
        <p>
          Try modifying your search queries, clearing filters, or changing the
          selected Exam in the header.
        </p>
      </div>
    );
  }

  return (
    <div className="directory-grid" id="universities-grid">
      {filteredUnis.map((uni) => (
        <UniversityCard
          key={uni.id}
          uni={uni}
          currentMode={currentMode}
          activeExamFilter={activeExamFilter}
          isStarred={favoritedIds.includes(uni.id)}
          onToggleStar={onToggleStar}
          onOpenModal={() => onOpenModal(uni.id)}
          onCopyLink={onCopyLink}
        />
      ))}
    </div>
  );
}
