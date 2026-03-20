import axios from "axios";
import { createPrompt } from "./prompt.js";

export async function summarizeText(text) {
  try {
    const prompt = createPrompt(text);

    const response = await axios.post(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        model: "llama-3.1-8b-instant",
        messages: [
          {
            role: "user",
            content: prompt
          }
        ],
        temperature: 0.3
      },
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${process.env.GROQ_API_KEY}`
        }
      }
    );

    const content = response.data.choices[0].message.content;

    let result;

    try {
      result = JSON.parse(content);
    } catch {
      throw new Error("Invalid JSON response from AI");
    }

    return result;

  } catch (error) {
    console.error("Groq Error:", error.response?.data || error.message);

    throw new Error("Failed to fetch response from AI");
  }
}