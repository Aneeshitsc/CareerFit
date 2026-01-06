import React, { useEffect, useState } from "react";
import axios from "axios";
import "./Dashboard.css";

const Dashboard = () => {
  const [resumes, setResumes] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch user's analyzed resumes
  useEffect(() => {
    const fetchResumes = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/user-resumes", {
          withCredentials: true,
        });

        if (res.data.success) {
          const formatted = res.data.resumes.map((item) => ({
            ...item,
            analysis: JSON.parse(item.analysis),
          }));
          setResumes(formatted);
        }
      } catch (error) {
        console.error("Error fetching resumes:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchResumes();
  }, []);

  if (loading) return <div className="dashboard-loading">Loading...</div>;

  return (
    <div className="dashboard">
      <h2>Your Resume Analyses</h2>

      {resumes.length === 0 ? (
        <p className="no-data">No resume analyses found. Upload a resume to get started!</p>
      ) : (
        <div className="resume-list">
          {resumes.map((resume, index) => (
            <div key={index} className="resume-card">
              <h3>📄 Resume Analysis #{index + 1}</h3>

              <section>
                <h4>🧠 Summary</h4>
                <p>{resume.analysis.summary || "No summary available."}</p>
              </section>

              <section>
                <h4>💡 Skills</h4>
                <ul className="skills-list">
                  {resume.analysis.skills?.map((skill, i) => (
                    <li key={i}>{skill}</li>
                  )) || <p>No skills found.</p>}
                </ul>
              </section>

              <section>
                <h4>🚀 Projects</h4>
                {resume.analysis.projects?.length ? (
                  resume.analysis.projects.map((proj, i) => (
                    <div key={i} className="project-item">
                      <strong>{proj.name}</strong>
                      <p>{proj.description}</p>
                      <em>{proj.impact}</em>
                    </div>
                  ))
                ) : (
                  <p>No projects listed.</p>
                )}
              </section>

              <section>
                <h4>🎓 Education</h4>
                {resume.analysis.education?.length ? (
                  resume.analysis.education.map((edu, i) => (
                    <div key={i}>
                      <strong>{edu.degree}</strong> — {edu.institution}
                      {edu.marks && <p>Marks: {edu.marks}</p>}
                    </div>
                  ))
                ) : (
                  <p>No education details found.</p>
                )}
              </section>

              <section className="ats-score">
                <h4>📊 ATS Score</h4>
                <div className="score-bar">
                  <div
                    className="score-fill"
                    style={{ width: `${resume.analysis.ats_score || 0}%` }}
                  ></div>
                </div>
                <p>{resume.analysis.ats_score || 0}/100</p>
              </section>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Dashboard;
