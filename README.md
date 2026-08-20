# Aarogya Connect (ఆరోగ్య కనెక్ట్)

**AI Symptom-Checker Chatbot in Telugu for Rural Andhra Pradesh Healthcare Access**

A hackathon project by **Aarogya Innovators** for problem statement **SITE-AP-014**.

## Overview

Aarogya Connect is a Telugu-first AI health assistant designed for rural communities in West Godavari, Andhra Pradesh. It allows users to:

1. Select Telugu or English
2. Enter symptoms in natural language
3. Receive intelligent follow-up questions
4. Get a preliminary symptom/risk assessment
5. See red flags and urgency levels
6. Get clear next-step guidance
7. Find nearby healthcare facilities (PHCs, CHCs, District Hospitals)
8. Understand safety disclaimers

> **IMPORTANT**: This is NOT a medical diagnosis system. It provides preliminary health guidance only and never replaces doctors or emergency medical care.

## Tech Stack

- **Frontend**: React.js, Vite, React Router, Axios
- **Backend**: Node.js, Express.js
- **Database**: MongoDB Atlas, Mongoose
- **AI**: LLM API (optional) with built-in demo mode fallback

## Project Structure

```
root/
├── client/ (frontend - actually at frontend/)
│   └── src/
│       ├── components/     # Reusable UI components
│       ├── pages/          # Page components
│       ├── services/       # API service layer
│       ├── hooks/          # Custom hooks
│       ├── context/        # React context providers
│       ├── translations/   # te.js, en.js
│       └── utils/          # Helper functions
│
├── server/ (actually at root)
│   ├── controllers/        # Request handlers
│   ├── routes/             # Express routes
│   ├── services/           # Business logic (AI, triage, symptoms)
│   ├── models/             # Mongoose models
│   ├── middleware/         # Auth, rate limiting, error handling
│   └── config/             # Configuration
│
├── .env.example
└── README.md
```

## Getting Started

## Deployment

### Backend on Render

1. Create a new **Web Service** on Render and select this GitHub repository.
2. Set the runtime to Node, build command to `npm install`, and start command to `npm start`.
3. Enter the secret values for `MONGO_USERNAME`, `MONGO_PASSWORD`, `MONGO_CLUSTER`, `JWT_SECRET`, and `AI_API_KEY`.
4. Keep the generated Render service URL, for example `https://arogya-innovators-api.onrender.com`.
5. Verify `https://YOUR-RENDER-URL/api/health` reports `databaseStatus: "connected"`.

### Frontend on Vercel

1. Import this GitHub repository into Vercel.
2. Set **Root Directory** to `frontend`.
3. Use the default Vite settings: build command `npm run build`, output directory `dist`.
4. Add the environment variable `VITE_API_URL` with the Render API URL plus `/api`, for example `https://YOUR-RENDER-URL/api`.
5. Deploy. `frontend/vercel.json` keeps React Router routes working on refresh.

### Backend on Fly.io

The backend can also run as a Fly.io app using the root `Dockerfile` and `fly.toml`.

```powershell
fly auth login
fly launch --no-deploy
fly secrets set MONGO_USERNAME="..." MONGO_PASSWORD="..." MONGO_CLUSTER="cluster0.ycgjurc.mongodb.net" MONGO_DATABASE="arogya_innovators" JWT_SECRET="..." AI_API_KEY="..." AI_API_URL="https://api.groq.com/openai/v1" AI_MODEL="openai/gpt-oss-120b"
fly deploy
fly status
fly logs
```

The Fly app listens on port `8000` and binds to `0.0.0.0`. Set Vercel's `VITE_API_URL` to `https://YOUR-FLY-APP.fly.dev/api` after deployment. Never commit `.env`; use `fly secrets` for production credentials.

### Prerequisites

- Node.js (v16+)
- MongoDB Atlas account (or local MongoDB)
- npm

### 1. Clone and Install Dependencies

```bash
# Install backend dependencies
npm install

# Install frontend dependencies
cd frontend
npm install
cd ..
```

### 2. Configure Environment Variables

Copy `.env.example` to `.env` and fill in your values:

```bash
# MongoDB Atlas
MONGO_USERNAME=your_mongo_username
MONGO_PASSWORD=your_mongo_password
MONGO_CLUSTER=cluster0.u1fepav.mongodb.net
MONGO_DATABASE=arogya_innovators

# JWT Secret
JWT_SECRET=your_jwt_secret_key

# AI API (Optional - if not set, demo mode is used automatically)
AI_API_KEY=
AI_API_URL=
AI_MODEL=
```

> **Note**: If `AI_API_KEY` and `AI_API_URL` are not set, the app automatically runs in **Demo Mode** using built-in sample scenarios. This is perfect for the hackathon.

### 3. Run the Application

```bash
# Start the backend server (from root)
npm run dev

# In a separate terminal, start the frontend
cd frontend
npm run dev
```

Open http://localhost:5173 in your browser.

## Demo Mode

The application includes a reliable demo mode that works even when the AI API is unavailable. It provides:

- **Scenario A**: Fever + headache (moderate urgency)
- **Scenario B**: Cough + fever (moderate urgency)
- **Scenario C**: Emergency/red-flag scenario (emergency)
- **Scenario D**: Simple low-risk scenario (low)

All demo/sample data is clearly labeled.

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | Server health check |
| POST | `/api/auth/register` | Register user |
| POST | `/api/auth/login` | Login user |
| GET | `/api/auth/me` | Get current user |
| POST | `/api/chat` | Send AI chat message |
| GET | `/api/chat/sessions` | Get user chat sessions |
| GET | `/api/chat/sessions/:id` | Get chat session details |
| POST | `/api/chat/sessions` | Create new chat session |
| DELETE | `/api/chat/sessions/:id` | Delete chat session |
| POST | `/api/symptoms/assess` | Assess symptoms |
| GET | `/api/symptoms/history` | Get symptom history |
| GET | `/api/facilities` | Get healthcare facilities |
| GET | `/api/facilities/:id` | Get facility by ID |

## Database Models

- **Member**: User registration data (name, email, phone, age, gender, language)
- **ChatSession**: Chat message history
- **SymptomAssessment**: Symptom analysis results
- **Facility**: Healthcare facility information (sample data)

## Security Measures

- ✅ Environment variables with `.env` and `.env.example`
- ✅ AI API keys only on the backend (never in React)
- ✅ JWT authentication
- ✅ Password hashing with bcrypt
- ✅ Rate limiting
- ✅ Helmet security headers
- ✅ CORS configuration
- ✅ Input validation
- ✅ No secrets in Git (`.gitignore` excludes `.env`)
- ✅ Friendly error messages (no stack traces exposed)

## Privacy

- We only collect what's necessary for the service
- No unnecessary personally identifiable information
- Users can delete their account and data at any time
- No sensitive health information stored in localStorage
- Full privacy policy included in-app

## Features Checklist

- [x] Telugu-first interface
- [x] English as secondary language
- [x] AI symptom conversation with follow-up questions
- [x] Preliminary assessment with urgency levels (LOW/MODERATE/URGENT/EMERGENCY)
- [x] Red flag detection
- [x] Emergency warnings
- [x] Healthcare facility directory for West Godavari
- [x] Demo mode with sample scenarios
- [x] Connection status handling
- [x] Offline/poor-network messages
- [x] Privacy/consent screen
- [x] Safety disclaimers throughout
- [x] Responsive mobile-first design
- [x] Large buttons and readable text

## Team

**Aarogya Innovators**

---

*This project was built for a hackathon and uses sample/demo data. For production use, replace sample facility data with verified government sources and follow all applicable medical/health regulations.*