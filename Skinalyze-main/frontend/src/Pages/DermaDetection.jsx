import React from "react";
import "./DermaDetection.css";

function DermaDetection() {
  return (
    <div className="derma-detection-container">
      <h1 className="page-title">My Skin Detection</h1>
      <div className="detection-content">
        {/* Image Upload Section */}
        <div className="image-upload">
          <div className="image-box">
            <p>Browse Image</p>
          </div>
          <textarea
            className="problem-description"
            placeholder="Describe your problem in short (optional)"
          ></textarea>
          <button className="submit-btn">Submit</button>
        </div>

        {/* Form Section */}
        <div className="form-section">
          <div className="form-group">
            <label>Name of disease</label>
            <input type="text" placeholder="Enter disease name" />
          </div>
          <div className="form-group">
            <label>Description</label>
            <input type="text" placeholder="Enter description" />
          </div>
          <div className="form-group">
            <label>Communicable</label>
            <input type="text" placeholder="Yes or No" />
          </div>
          <div className="form-group">
            <label>Symptoms</label>
            <input type="text" placeholder="Enter symptoms" />
          </div>
          <div className="form-group">
            <label>Causes</label>
            <input type="text" placeholder="Enter causes" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default DermaDetection;
