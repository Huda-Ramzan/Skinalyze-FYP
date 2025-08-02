import React, { useState } from "react";
import "./ExploreDerma.css";

const ExploreDerma = () => {
  const [search, setSearch] = useState("");
  const [selectedDisease, setSelectedDisease] = useState(null);

  const diseases = [
    "Acne",
    "Cold Sore",
    "Blister",
    "Hives",
    "Actinic Keratosis",
    "Rosacea",
    "Carbuncle",
    "Latex allergy",
    "Eczema",
  ];

  const diseaseDetails = {
    Acne: {
      name: "Acne",
      description:
        "A skin condition that occurs when hair follicles are clogged with oil and dead skin cells.",
      symptoms: "Pimples, blackheads, whiteheads.",
      causes: "Excess oil production, clogged hair follicles, bacteria, and hormones.",
    },
    // Add details for other diseases...
  };

  const filteredDiseases = diseases.filter((disease) =>
    disease.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="explore-page">
      {/* Sidebar for Search & Disease List */}
      <aside className="explore-sidebar">
        {/* Search Box */}
        <div className="search-container">
          <input
            type="text"
            placeholder="Search diseases..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="search-input"
          />
          <button className="search-reset" onClick={() => setSearch("")}>
            &#8634;
          </button>
        </div>

        {/* Disease List */}
        <div className="disease-list">
          {filteredDiseases.map((disease) => (
            <button
              key={disease}
              className={`disease-item ${selectedDisease === disease ? "active" : ""}`}
              onClick={() => setSelectedDisease(disease)}
            >
              {disease}
            </button>
          ))}
        </div>
      </aside>

      {/* Disease Details Section */}
      <main className="disease-details">
        {selectedDisease ? (
          <>
            <h2>{diseaseDetails[selectedDisease]?.name || "Loading..."}</h2>
            <div className="detail-box">
              <h3>Description</h3>
              <p>{diseaseDetails[selectedDisease]?.description || "Loading..."}</p>
            </div>
            <div className="detail-box">
              <h3>Symptoms</h3>
              <p>{diseaseDetails[selectedDisease]?.symptoms || "Loading..."}</p>
            </div>
            <div className="detail-box">
              <h3>Causes</h3>
              <p>{diseaseDetails[selectedDisease]?.causes || "Loading..."}</p>
            </div>
          </>
        ) : (
          <h2>Select a disease to see details</h2>
        )}
      </main>
    </div>
  );
};

export default ExploreDerma;
