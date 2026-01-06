// import React, { useState } from "react";
// import axios from "axios";
// import "./ResumeAnalyzer.css";

// const ResumeAnalyzer = () => {
//   const [resumeText, setResumeText] = useState("");
//   const [jobDesc, setJobDesc] = useState("");
//   const [analysis, setAnalysis] = useState("");
//   const [loading, setLoading] = useState(false);

//   const handleAnalyze = async () => {
//     if (!resumeText.trim()) {
//       alert("Please paste your resume text!");
//       return;
//     }

//     setLoading(true);
//     setAnalysis("");

//     try {
//       const res = await axios.post(
//         "http://localhost:3000/api/resume/analyze",
//         {
//           resumeText,
//           jobDescription: jobDesc,
//         },
//         { withCredentials: true }
//       );

//       if (res.data.success) {
//         setAnalysis(res.data.analysis);
//       } else {
//         alert(res.data.message);
//       }
//     } catch (err) {
//       alert("Error analyzing resume");
//       console.error(err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="resume-analyzer">
//       <h2>AI Resume Analyzer</h2>
//       <p>Paste your resume text or job description below for analysis.</p>

//       <textarea
//         className="resume-input"
//         placeholder="Paste your resume text here..."
//         value={resumeText}
//         onChange={(e) => setResumeText(e.target.value)}
//       />

//       <textarea
//         className="jobdesc-input"
//         placeholder="Optional: Paste job description to compare..."
//         value={jobDesc}
//         onChange={(e) => setJobDesc(e.target.value)}
//       />

//       <button
//         className="analyze-btn"
//         onClick={handleAnalyze}
//         disabled={loading}
//       >
//         {loading ? "Analyzing..." : "Analyze Resume"}
//       </button>

//       {analysis && (
//         <div className="analysis-result">
//           <h3>AI Feedback</h3>
//           <pre>{analysis}</pre>
//         </div>
//       )}
//     </div>
//   );
// };

// export default ResumeAnalyzer;

import React, { useState } from "react";
import axios from "axios";
import "./ResumeAnalyzer.css";

const ResumeAnalyzer = () => {
  const [file, setFile] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) return alert("Please upload a PDF file");

    setLoading(true);
    const formData = new FormData();
    formData.append("resume", file);

    try {
      const { data } = await axios.post(
        "http://localhost:5000/api/resume/analyze",
        formData,
        { withCredentials: true }
      );
      console.log("Analysis result:", data);
      setResult(data.analysis);
    } catch (err) {
      alert("Failed to analyze resume. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="resume-analyzer">
      <form onSubmit={handleSubmit}>
        <input type="file" accept=".pdf" onChange={(e) => setFile(e.target.files[0])} />
        <button type="submit" disabled={loading}>
          {loading ? "Analyzing..." : "Analyze Resume"}
        </button>
      </form>

      {result && (
        <div className="analysis-output">
          <h3>Resume Analysis</h3>
          <p><b>ATS Score:</b> {result.ats_score}/100</p>
          <p><b>Summary:</b> {result.summary}</p>
          <p><b>Skills:</b> {result.skills?.join(", ")}</p>
        </div>
      )}
    </div>
  );
};

export default ResumeAnalyzer;
