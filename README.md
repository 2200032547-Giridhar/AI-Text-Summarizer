
# ✨ AI Text Summarizer App

  

A simple full-stack application that converts unstructured text into a **structured and insightful summary** using an LLM API.

  

---
## 🚀 Features

  

- Accepts unstructured text input

- Generates:

- ✨ Insightful one-sentence summary (not just shortened text)

- 📝 Three key points (concise and meaningful)

- 📊 Sentiment analysis (positive / neutral / negative)

- Clean and responsive UI

- Loading indicator and error handling

- Secure backend API integration

  

---

  

## 🛠️ Tech Stack

  

Frontend:

- React.js (Vite)

- CSS (custom styling)

  

Backend:

- Node.js

- Express.js

  

LLM API:

- Groq API (llama-3.1-8b-instant model)

  

Other Tools:

- dotenv

- cors

- axios

  

---

  

## 📂 Project Structure
```ai-summarizer-app/  
├── client/ # React frontend  
├── server/ # Node.js backend  
└── README.md
```
---
## ⚙️ Setup Instructions

### 1. Clone Repository
``` 
git clone https://github.com/2200032547-Giridhar/AI-Text-Summarizer
cd ai-summarizer-app
```

---

### 2. Setup Backend

```
cd server  
npm install
```

Create `.env` file:
```
GROQ_API_KEY=your_api_key_here
```
Run backend:
```
http://localhost:5000/
```

---

### 3. Setup Frontend
```
cd client  
npm install  
npm run dev
```

Frontend runs at:
```
http://localhost:5173
```


---

## 📌 API Endpoint

### POST `/api/summarize`

Request:

```json
{
  "text": "Your input text here"
}
```
Response:
```
{
  "summary": "Insightful summary",
  "keyPoints": [
    "Point 1",
    "Point 2",
    "Point 3"
  ],
  "sentiment": "negative"
}
```
## 🧩 Architecture Overview


#### Frontend (React)  
	→ sends text to backend API

#### Backend (Node + Express)  
	→ validates input  
	→ sends prompt to LLM (Groq)

#### LLM  
	→ returns structured JSON

#### Backend  
	→ sends result to frontend

#### Frontend  
	→ displays summary, key points, sentiment

---

## 🔐 Why Backend for API?

The API call is handled in the backend to keep the API key secure and prevent exposure in the browser.

---

## 🧠 Prompt Design

The prompt is designed to:
- Enforce strict JSON output format
- Avoid free-form or unnecessary text
- Ensure concise and structured responses
- Encourage rephrasing instead of copying input

---

## 🚀 Improvements Made

Initially, the model was returning summaries similar to the input text.  
To improve this, the prompt was refined to:
- Encourage abstraction and interpretation
- Generate more meaningful and insightful summaries
- Reduce direct copying from the original input

## 📸 Screenshot
### 🏠 Home Page
![AI Summarizer UI](assets/First_Picture.png)
### ✨ Text Page
![AI Summarizer UI](assets/Second_Picture.png)
###  📊  Result Page
![AI Summarizer UI](assets/Third_Picture.png)