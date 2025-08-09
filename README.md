# Note Taking AI App

A modern, full-stack note-taking application featuring a rich Markdown editor, AI-powered chat assistant, and robust note organization. Designed for productivity, this app enables users to create, edit, and manage notes efficiently, with seamless AI integration for brainstorming, summarization, and more.

---

## Features

- **Markdown Editor**: Write and format notes using Markdown with live preview and syntax highlighting.
- **AI Chat Assistant**: Interact with an AI assistant for brainstorming, summarizing notes, answering questions, and generating content.
- **Note Organization**: Create, organize, and manage notes in collections and folders.
- **Persistent Storage**: Notes are saved locally and/or via backend APIs for reliability.
- **Export/Import**: Export notes to Markdown or plain text; import existing notes.
- **Responsive UI**: Clean, user-friendly interface optimized for desktop and mobile.
- **Multi-Tab Support**: Work with multiple notes or chat sessions simultaneously.
- **Customizable**: Easily extend or modify features for personal workflows.

---

## Setup Instructions

### Prerequisites

- **Node.js** (v18+ recommended)
- **npm** (v9+ recommended)
- **Python** (v3.10+ recommended)
- **pip** (for Python dependencies)

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/note-taking-ai-app.git
cd note-taking-ai-app
```

### 2. Frontend Setup

#### Install Dependencies

```bash
npm install
```

#### Development Server

```bash
npm run dev
```

- The app will be available at `http://localhost:5173` (default Vite port).

#### Production Build

```bash
npm run build
npm run preview
```

- Serves the optimized build for production preview.

### 3. Backend (AI & API) Setup

#### Install Python Dependencies

Navigate to the backend directory:

```bash
cd AI_Backend
pip install -r requirements.txt
```

> If `requirements.txt` is missing, install manually:
>
> ```
> pip install flask openai python-dotenv
> ```

#### Environment Variables

Create a `.env` file in `AI_Backend/` with the following (example):

```
OPENAI_API_KEY=your-openai-api-key
FLASK_ENV=development
```

#### Run the Backend Server

```bash
python run.py
```

- The backend will run at `http://localhost:5000` by default.

#### CORS

CORS is enabled for local development. For production, configure allowed origins in `AI_Backend/config.py`.

---

## Usage Guidelines

### Markdown Editor

- Access via `editor.html`.
- Write notes in Markdown; live preview is shown.
- Save, edit, and organize notes using the sidebar or menu.

### AI Chat Assistant

- Access via `chat.html`.
- Type questions or prompts; the AI responds contextually.
- Use for brainstorming, summarization, or Q&A.

### Note Organization

- Use the menu/sidebar to create folders and collections.
- Drag and drop notes to organize.
- Search and filter notes by title or content.

### Export/Import

- Export notes as `.md` or `.txt` files.
- Import existing notes via the UI.

---

## Dependencies

### Frontend

Listed in [`package.json`](package.json):

- **Vite**: ^4.0.0
- **Prettier**: ^3.2.5
- **Other JS/CSS**: Vanilla JS, no major frameworks

### Backend

Listed in [`AI_Backend/requirements.txt`](AI_Backend/requirements.txt) or as used in [`AI_Backend/config.py`](AI_Backend/config.py):

- **Flask**: ^2.2.5
- **OpenAI**: ^1.13.3
- **python-dotenv**: ^1.0.1

---

## Additional Notes

- **API Keys**: The OpenAI API key is required for AI chat features. Store it in `AI_Backend/.env`.
- **CORS**: Configured for local development; update for production as needed.
- **Data Storage**: Notes are stored locally and/or via backend APIs. Ensure backend is running for full functionality.
- **Export/Import**: Use the UI to export/import notes. Large imports may require backend support.
- **Customization**: Extend features by editing scripts in the `scripts/` directory or backend routes in `AI_Backend/app/routes/`.
- **Support**: For issues or feature requests, open an issue on GitHub.

---

## License

MIT License. See [`LICENSE`](LICENSE) for details.
