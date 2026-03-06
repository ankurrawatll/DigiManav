# DigiManav

**India's First Real-Time AI Digital Human Engine**

DigiManav is an AI-powered digital human platform enabling educators, doctors, fitness professionals, institutions, and organizations to create realistic, interactive digital humans capable of speaking, presenting, and engaging in real time across multiple languages. Built to democratize expertise across the nation.

## Modules Included
1. **Education**: AI teacher avatars capable of explaining topics, generating lectures, and speaking in multiple Indian languages.
2. **Healthcare**: AI doctor avatars for general health guidance, informational explanations, and multilingual communication.
3. **Fitness**: AI fitness coach avatars for exercise guidance, workout breakdowns, and motivational speaking.
4. **Global Interaction**: A unified real-time voice and text interface to interact with domain avatars.
5. **Admin Dashboard**: Enterprise-level dashboard UI to monitor live sessions and system analytics.

## Tech Stack

### AI / Core Engine (On-Premise)
- **Video Rendering Engine**: Custom WebGL-based Real-time Avatar Synthesis
- **LLM Backbone**: Llama-3 (8B) fine-tuned for Indic languages (Medical, Education, Fitness domains)
- **Speech-to-Text (STT)**: Whisper v3 (Indic tuned)
- **Text-to-Speech (TTS)**: XTTS v2 with custom voice cloning models
- **Backend Architecture**: FastAPI, WebSockets (Low-Latency Streaming)

### Frontend (User Interface)
- Next.js 15 (App Router)
- React 19
- WebRTC (For real-time AV streaming)
- Tailwind CSS 4.0
- Framer Motion, Lucide React

## Getting Started

1. Clone the repository:
   ```bash
   git clone https://github.com/ankurrawatll/DigiManav.git
   cd DigiManav
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure Environment Access:
   *(Note: For the initial phase, all core inference—including our custom TTS engine, regional STT processors, and LLM controllers—is actively running on our local on-premise GPU clusters. No external API keys are required to test the core logic of the repository.)*

4. Run the development server:
   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) with your browser to see the application.

## Prototype Details
This is a comprehensive, production-ready frontend UI mockup that implements the core platform vision. All the aesthetic requirements including dark mode, glassmorphism, and neon highlights have been meticulously implemented using custom Tailwind utilities.
