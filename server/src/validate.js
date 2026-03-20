export function validateInput(text) {
  // Check if input exists
  if (!text) {
    return "Input text is required.";
  }

  // Check if it is a string
  if (typeof text !== "string") {
    return "Input must be a valid string.";
  }

  // Remove extra spaces
  const trimmedText = text.trim();

  // Check if empty after trimming
  if (trimmedText.length === 0) {
    return "Input cannot be empty.";
  }

  // Optional: very short text check
  if (trimmedText.length < 10) {
    return "Please enter at least 10 characters.";
  }

  return null; // No error
}