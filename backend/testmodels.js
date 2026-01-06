import { GoogleGenerativeAI } from "@google/generative-ai";
import dotenv from "dotenv";

dotenv.config();

async function listModels() {
  try {
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

    // Use the REST API endpoint directly, since listModels() isn't always exposed in SDK
    const response = await fetch(
      "https://generativelanguage.googleapis.com/v1/models?key=" + process.env.GEMINI_API_KEY
    );

    const data = await response.json();
    console.log("✅ Available Gemini models:");
    console.log(data.models?.map(m => m.name) || data);
  } catch (error) {
    console.error("❌ Error fetching Gemini models:", error);
  }
}

listModels();
