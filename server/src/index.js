import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import { summarizeText } from "./llm.js";
import { validateInput } from "./validate.js";

dotenv.config();

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Test route
app.get("/", (req, res) => {
  res.send("Server is running...");
});

// Main API route
app.post("/api/summarize", async (req, res) => {
  try {
    const text = req.body.text;

    // Validate input
    const error = validateInput(text);
    if (error) {
      return res.status(400).json({ error });
    }

    // Call LLM function
    const result = await summarizeText(text);

    return res.json(result);
  } catch (err) {
    console.error("Error:", err.message);

    return res.status(500).json({
      error: "Something went wrong while summarizing"
    });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});