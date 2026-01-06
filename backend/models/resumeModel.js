// import mongoose from "mongoose";

// const resumeSchema = new mongoose.Schema(
//   {
//     userId: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "users",
//       required: true,
//     },
//     summary: String,
//     skills: [String],
//     projects: [String],
//     education: [String],
//     atsScore: Number,
//     analysisText: String,
//   },
//   { timestamps: true }
// );

// const ResumeAnalysis = mongoose.model("ResumeAnalysis", resumeSchema);
// export default ResumeAnalysis;

import mongoose from "mongoose";

const resumeSchema = new mongoose.Schema(
  {
    userId: { 
      type: mongoose.Schema.Types.ObjectId, 
      ref: "users", 
      required: true 
    },
    fileName: {
      type: String,
      required: true
    },
    originalText: {
      type: String,
      required: true
    },
    analysis: {
      score: Number,
      skills: [String],
      wordCount: Number,
      summary: String
    }
  },
  { timestamps: true }
);

const ResumeAnalysis = mongoose.model("ResumeAnalysis", resumeSchema);
export default ResumeAnalysis;