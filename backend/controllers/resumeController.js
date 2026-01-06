
// import fs from "fs";
// import OpenAI from "openai";
// import * as pdfParse from "pdf-parse";
// import ResumeAnalysis from "../models/resumeModel.js";
// import jwt from "jsonwebtoken";

// const openai = new OpenAI({
//   apiKey: process.env.OPENAI_API_KEY,
// });

// // Extract user ID from JWT token
// const getUserIdFromToken = (req) => {
//   const token = req.cookies.token;
//   if (!token) return null;
//   try {
//     const decoded = jwt.verify(token, process.env.JWT_SECRET);
//     return decoded.id;
//   } catch {
//     return null;
//   }
// };

// // Basic text analysis function
// const analyzeResumeText = (text) => {
//   const keywords = [
//     'javascript', 'react', 'node', 'express', 'mongodb',
//     'python', 'java', 'c++', 'sql', 'nosql', 
//     'aws', 'docker', 'kubernetes', 'html', 'css'
//   ];

//   const lower = text.toLowerCase();
//   const skills = keywords.filter(k => lower.includes(k));
//   const wordCount = text.split(/\s+/).filter(Boolean).length;
//   const score = Math.min(100, Math.floor(20 + (skills.length * 10)));

//   return {
//     score,
//     skills,
//     wordCount,
//     summary: `Resume contains ${skills.length} relevant skills. Overall score: ${score}/100`
//   };
// };

// // Upload and analyze resume
// export const analyzeResume = async (req, res) => {
//   try {
//     if (!req.file) {
//       return res.status(400).json({ 
//         success: false, 
//         message: "No file uploaded" 
//       });
//     }
//     console.log("Uploaded file:", req.file);
//     const userId = getUserIdFromToken(req);
//     if (!userId) {
//       return res.status(401).json({ 
//         success: false, 
//         message: "Unauthorized" 
//       });
//     }

//     const filePath = req.file.path;
//     let text = '';

//     try {
//       // Handle PDF files
//       if (req.file.mimetype === 'application/pdf') {
//         const buffer = fs.readFileSync(filePath);
//         const pdfData = await pdfParse.default(buffer);
//         text = pdfData.text;
//       } else {
//         // Handle text files
//         text = fs.readFileSync(filePath, 'utf8');
//       }

//       if (!text || text.trim().length < 50) {
//         throw new Error('Could not extract readable text from file');
//       }

//       // Create prompt for OpenAI
//       const prompt = `
//         You are an expert ATS resume analyzer and career coach.
//         Analyze the following resume text and provide a detailed structured output in JSON format with the following keys:
//         {
//           "summary": "2-3 sentence overview about the candidate's professional profile",
//           "skills": ["List of key hard and soft skills extracted from resume"],
//           "projects": [
//             {
//               "name": "Project Title",
//               "description": "Short summary of what it is",
//               "impact": "How it adds value or could be improved"
//             }
//           ],
//           "education": [
//             {
//               "institution": "Name of school or college",
//               "degree": "Degree or qualification",
//               "marks": "Percentage or CGPA if available"
//             }
//           ],
//           "ats_score": "Score out of 100 evaluating ATS compatibility"
//         }
//         Here is the resume text:
//         ${text}
//       `;

//       // Get AI analysis
//       const aiResponse = await openai.chat.completions.create({
//         model: "gpt-3.5-turbo",
//         messages: [{ role: "user", content: prompt }],
//         temperature: 0.3,
//       });

//       // Parse AI response
//       let analysisJSON;
//       try {
//         analysisJSON = JSON.parse(aiResponse.choices[0].message.content.trim());
//       } catch (err) {
//         console.warn("Could not parse AI response as JSON, using basic analysis");
//         analysisJSON = analyzeResumeText(text);
//       }

//       // Save to database
//       const resumeAnalysis = new ResumeAnalysis({
//         userId,
//         fileName: req.file.originalname,
//         originalText: text,
//         analysis: analysisJSON
//       });

//       await resumeAnalysis.save();

//       // Cleanup uploaded file
//       fs.unlink(filePath, () => {});

//       return res.json({
//         success: true,
//         message: "Resume analyzed successfully",
//         analysis: analysisJSON
//       });

//     } catch (error) {
//       // Cleanup file on error
//       fs.unlink(filePath, () => {});
//       throw error;
//     }

//   } catch (error) {
//     console.error("Resume analysis error:", error);
//     return res.status(500).json({
//       success: false,
//       message: error.message || "Error analyzing resume"
//     });
//   }
// };

// // Get all resumes for a user
// export const getUserResumes = async (req, res) => {
//   try {
//     const userId = getUserIdFromToken(req);
//     if (!userId) {
//       return res.status(401).json({ 
//         success: false, 
//         message: "Unauthorized" 
//       });
//     }

//     const resumes = await ResumeAnalysis.find({ userId })
//       .sort({ createdAt: -1 })
//       .select('-originalText');

//     return res.json({
//       success: true,
//       resumes
//     });
//   } catch (error) {
//     return res.status(500).json({
//       success: false,
//       message: error.message
//     });
//   }
// };

// // Get single resume analysis by ID
// export const getResumeById = async (req, res) => {
//   try {
//     const userId = getUserIdFromToken(req);
//     if (!userId) {
//       return res.status(401).json({
//         success: false,
//         message: "Unauthorized"
//       });
//     }

//     const resume = await ResumeAnalysis.findOne({
//       _id: req.params.id,
//       userId
//     });

//     if (!resume) {
//       return res.status(404).json({
//         success: false,
//         message: "Resume analysis not found"
//       });
//     }

//     return res.json({
//       success: true,
//       resume
//     });
//   } catch (error) {
//     return res.status(500).json({
//       success: false,
//       message: error.message
//     });
//   }
// };
import fs from "fs";
import path from "path";
import jwt from "jsonwebtoken";
import ResumeAnalysis from "../models/resumeModel.js";
import { GoogleGenerativeAI } from "@google/generative-ai";

// ✅ Initialize Gemini with your API key
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// ✅ Helper function to extract user ID from JWT
const getUserIdFromToken = (req) => {
  const token = req.cookies.token;
  if (!token) return null;
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    return decoded.id;
  } catch {
    return null;
  }
};

// ✅ Analyze Resume (using Gemini instead of OpenAI)
export const analyzeResume = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: "No file uploaded" });
    }

    const userId = getUserIdFromToken(req);
    if (!userId) {
      return res.status(401).json({ success: false, message: "Unauthorized" });
    }

    const filePath = path.join(process.cwd(), req.file.path);
    const fileBuffer = fs.readFileSync(filePath);
    const base64Data = fileBuffer.toString("base64");

    const prompt = `
You are an expert ATS resume analyzer and recruiter.

Analyze this resume and return **only valid JSON** in this exact format:
{
  "name": "Candidate name if found",
  "summary": "2–3 sentence overview about the candidate",
  "education": [{"institution": "...", "degree": "...", "marks": "..."}],
  "skills": ["Skill1", "Skill2", ...],
  "projects": [{"name": "...", "description": "...", "impact": "..."}],
  "ats_score": "Score out of 100"
}

The resume content is provided below (base64-encoded if PDF):
${base64Data}
`;

    // ✅ Use Gemini model
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

    const result = await model.generateContent(prompt);
    const aiResponse = result.response.text();

    console.log("🤖 Gemini raw output:", aiResponse);

    let analysisJSON;
    try {
      analysisJSON = JSON.parse(aiResponse);
    } catch (err) {
      console.warn("⚠️ Could not parse Gemini response, using fallback text");
      analysisJSON = { summary: aiResponse };
    }

    fs.unlinkSync(filePath);

    // ✅ Save to database
    const resumeAnalysis = new ResumeAnalysis({
      userId,
      fileName: req.file.originalname,
      originalText: "Resume processed via Gemini AI",
      analysis: analysisJSON,
    });

    await resumeAnalysis.save();

    return res.json({
      success: true,
      message: "✅ Resume analyzed successfully",
      analysis: analysisJSON,
    });
  } catch (error) {
    console.error("❌ Resume analysis error:", error);
    return res.status(500).json({
      success: false,
      message: error.message || "Error analyzing resume",
    });
  }
};

// ✅ Fetch user’s resumes
export const getUserResumes = async (req, res) => {
  try {
    const userId = getUserIdFromToken(req);
    if (!userId) {
      return res.status(401).json({ success: false, message: "Unauthorized" });
    }

    const resumes = await ResumeAnalysis.find({ userId })
      .sort({ createdAt: -1 })
      .select("-originalText");

    return res.json({ success: true, resumes });
  } catch (error) {
    console.error("❌ Fetch resumes error:", error);
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
