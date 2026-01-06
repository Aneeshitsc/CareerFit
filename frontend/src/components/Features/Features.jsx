import React from "react";
import "./Features.css";

const features = [
  {
    icon: "🧠",
    title: "AI Resume Suggestions",
    desc: "Get intelligent feedback and improvement tips using OpenAI.",
  },
  {
    icon: "📊",
    title: "Job Matching Engine",
    desc: "Find jobs tailored for skills, experience, and resume content.",
  },
  {
    icon: "📈",
    title: "Progress Dashboard",
    desc: "Track your resume’s performance and saved job matches over time.",
  },
];

const Features = () => {
  return (
    <div className="features-container">
      {features.map((feat, idx) => (
        <div key={idx} className="feature-box">
          <div className="icon">{feat.icon}</div>
          <h3>{feat.title}</h3>
          <p>{feat.desc}</p>
        </div>
      ))}
    </div>
  );
};

export default Features;
