# AI-Powered Document Summarization System

A professional, production-ready MERN stack application that leverages Hugging Face's state-of-the-art Natural Language Processing models to summarize long documents, articles, and raw text into concise insights.

## 🚀 Features

- **Document Processing**: Upload PDF, DOCX, and TXT files for instant summarization.
- **URL Extraction**: Paste an article link to automatically extract content and summarize.
- **AI Customization**: Choose between Short, Medium, and Detailed summary lengths.
- **Secure Authentication**: JWT-based login and registration system.
- **User Dashboard**: Keep track of your history and download previous summaries.
- **Modern UI**: Built with React, Tailwind CSS, and Framer-inspired aesthetics.

## 🛠️ Tech Stack

- **Frontend**: React.js, Tailwind CSS, Lucide Icons, React Router, Headless UI.
- **Backend**: Node.js, Express.js, JWT, Multer.
- **Database**: MongoDB with Mongoose.
- **AI Engine**: Hugging Face Inference API (`facebook/bart-large-cnn`).

---

## ⚙️ Installation & Setup

### 1. Prerequisites

- Node.js (v16+)
- MongoDB Atlas account (or local MongoDB)
- Hugging Face API Token ([Get it for free here](https://huggingface.co/settings/tokens))

### 2. Backend Setup

1. Open the `/backend` directory.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Update `.env` file with your credentials:
   ```env
   PORT=5000
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret
   HF_API_KEY=your_huggingface_api_key
   ```
4. Start the server:
   ```bash
   npm run dev
   ```

### 3. Frontend Setup

1. Open the `/frontend` directory.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the application:
   ```bash
   npm run dev
   ```

---

## 🎨 Design System

- **Typography**: Inter (Modern, Clean)
- **Primary Color**: Deep Sky Blue (#0ea5e9)
- **Vibe**: SaaS-like, Premium, Minimalistic

## 📝 License

MIT License. Created for educational purposes.
