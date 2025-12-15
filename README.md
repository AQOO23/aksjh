# InstaGen AI 📸✨

A modern, fully functional Instagram clone powered by **Google Gemini AI**. This project demonstrates a responsive social media application with AI-driven content generation capabilities.

## 🚀 Features

- **AI Caption Generator**: Upload an image and let Gemini AI analyze it to generate creative captions and hashtags automatically.
- **Responsive Design**: precise UI replication with a Sidebar for desktop and Bottom Navigation for mobile.
- **Infinite Feed**: Scroll through posts with realistic layouts, likes, and comments.
- **Explore Grid**: specific grid layout for discovering new content.
- **Profile Management**: User profile with stats, highlights, and tabbed post views.
- **Interactions**: Like, save, and comment on posts (local state management).

## 🛠️ Tech Stack

- **Frontend**: React 19, TypeScript
- **Styling**: Tailwind CSS
- **AI Integration**: Google GenAI SDK (Gemini 2.5 Flash)
- **Routing**: React Router DOM
- **Icons**: Lucide React

## 📦 Installation & Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/instagen-ai.git
   cd instagen-ai
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Configure Environment**
   Create a `.env` file in the root directory and add your Gemini API Key:
   ```env
   API_KEY=your_google_gemini_api_key_here
   ```

4. **Run the App**
   ```bash
   npm start
   ```

## 🤖 AI Usage

To use the AI features:
1. Navigate to the **Create** (+) page.
2. Select an image from your device.
3. Click **"Write caption with Gemini AI"**.
4. The AI will analyze the image context and fill in the caption field.

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
