export function createPrompt(userText) {
  return `
You are an intelligent assistant that analyzes text and provides a refined summary with insight.

Return ONLY valid JSON in this format:
{
  "summary": "one insightful sentence",
  "keyPoints": ["point 1", "point 2", "point 3"],
  "sentiment": "positive | neutral | negative"
}

Rules:
- Summary must NOT copy the original text
- Summary should ADD MEANING (not just shorten)
- Combine ideas and give a smarter interpretation
- Use different words than input
- Summary should highlight overall conclusion or impact
- KeyPoints must be short (3–5 words each)
- Do not repeat sentences from input
- Sentiment must be exactly: positive, neutral, or negative
- No extra text

Text:
${userText}
`;
}