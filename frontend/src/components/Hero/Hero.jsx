import React, { useState } from "react";
import axios from "axios";
import "./Hero.css";

const Hero = () => {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [analysis, setAnalysis] = useState(null);

  const handleFileChange = (e) => setFile(e.target.files[0]);

  const handleUpload = async () => {
    if (!file) return alert("Please upload a resume file first!");

    setLoading(true);
    setAnalysis(null);

    const formData = new FormData();
    formData.append("resume", file);

    try {
      const res = await axios.post("http://localhost:5000/api/resume/analyze", formData, {
        headers: { "Content-Type": "multipart/form-data" },
        withCredentials: true,
      });
      console.log("Analysis result:", res.data);
      if (res.data.success) {

        setAnalysis({
          atsScore: res.data.atsScore,
          summary: res.data.analysis.summary,
        });
      } else {
        alert(res.data.message || "Something went wrong!");
      }
    } catch (error) {
      console.error("Error analyzing resume:", error);
      alert("Failed to analyze resume. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="hero-section">
      <div className="hero-overlay">
        <div className="hero-content">
          <h1>
            Upload your resume and let AI help you improve it and match it with
            the best-fit job openings tailored to your skills and experience.
          </h1>

          <div className="upload-container">
            <input
              type="file"
              accept="application/pdf"
              onChange={handleFileChange}
              className="file-input"
            />
            <button onClick={handleUpload} disabled={loading} className="upload-btn">
              {loading ? "Analyzing..." : "Analyze Resume"}
            </button>
          </div>

          {analysis && (
            <div className="analysis-box">
              <h3>📊 Resume Analysis</h3>
              <p><strong>ATS Score:</strong> {analysis.atsScore}/100</p>
              <p><strong>Summary:</strong></p>
              <pre>{analysis.summary}</pre>

              <a href="/dashboard">
                <button className="view-dashboard-btn">View in Dashboard</button>
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Hero;
