# TheraTalk

### AI-Powered Mental Wellness & Personal Growth Companion for Students

## Project Overview

**TheraTalk** is an AI-powered, chat-based mental wellness assistant
designed to support students in managing stress, building emotional
resilience, and improving their overall mental well-being.\
The application provides a safe, empathetic, and interactive space where
students can freely express their thoughts and receive instant,
supportive guidance.

Built with an intelligent conversational engine, TheraTalk not only
offers mental health assistance but also promotes personal growth
through reflective prompts, structured suggestions, and wellness
exercises.

## Project Objective

The main goal of **TheraTalk** is to make mental wellness support more
accessible, especially for students who:

-   Hesitate to reach out for help\
-   Need guidance during stressful academic periods\
-   Want a safe space for emotional expression\
-   Seek personal development tips and mindset improvement

TheraTalk aims to empower students to develop healthier emotional
habits, improve self-awareness, and handle daily challenges with greater
confidence.

## Key Features

### AI-Based Mental Health Guidance

-   Utilizes natural language understanding (NLU) to interpret student
    messages\
-   Provides supportive, non-judgmental responses\
-   Helps with stress, anxiety, burnout, academic pressure, and
    emotional concerns

### 💬 Chat-Driven Interaction

-   Students can interact with the assistant just like chatting with a
    real person\
-   Offers instant replies without waiting for human intervention\
-   Designed to feel friendly, empathetic, and student-centered

------------------------------------------------------------------------

### How to Use TheraTalk

Using **TheraTalk** is simple and intuitive. The app enables students to
begin conversations with the AI assistant instantly.

### 1️⃣ Sign Up or Continue with Email

To consume this application, users can:\
- **Register** with their basic details, or\
- **Continue using existing email credentials** for a quick login

### 2️⃣ Start Chatting

After logging in, users will see a **chat interface** where they can:\
- Type their questions, thoughts, or emotional concerns\
- Receive instant, empathetic AI-powered responses\
- Explore wellness tips, stress‑relief techniques, and mindset‑growth
suggestions

Example interactions:\
- "I am feeling stressed about exams."\
- "I'm unable to concentrate today."\
- "I feel anxious about my assignments."

### 3️⃣ Voice Interaction (Optional)

TheraTalk supports **voice-based input**, allowing users to:\
- Speak their queries\
- Listen to AI responses\
- Experience a natural, conversational flow similar to voice assistants

### Prerequisites

- Node.js (version 18.x or later recommended)
- npm or yarn

### Setup

1.  **Clone the repository :**  
Github Link :https://github.com/KundanaDeevi/TheraTalk.git
2.  **Install dependencies:**
    ```bash
    npm install
    # or
    yarn install
    ```

## Core Features

-   **AI Conversational Therapy**: Voice-interactive (or text-based) AI for stress relief and mental well-being.
-   **User Authentication**: Secure user accounts using Firebase Authentication.
-   **Voice Interface**: Voice input/output for a more natural interaction in the therapy module (browser permitting).

## Project Structure

-   `src/app/`: Next.js App Router pages and layouts.
    -   `(auth)/`: Authentication-related pages (login, signup).
    -   `dashboard/`: Authenticated user dashboard pages (career, therapy).
-   `src/components/`: Reusable UI components.
    -   `auth/`: Authentication form components.
    -   `layout/`: Layout components (Header, Sidebar, UserMenu).
    -   `therapy/`: Components specific to the AI Therapy feature.
    -   `ui/`: ShadCN UI components.
-   `src/contexts/`: React Context providers (e.g., `AuthContext`).
-   `src/hooks/`: Custom React hooks (e.g., `useSpeechRecognition`, `useSpeechSynthesis`).
-   `src/lib/`: Utility functions and Firebase initialization (`firebase.ts`).
-   `src/ai/`: Genkit AI flow definitions.
    -   `flows/`: Contains the pre-implemented AI logic for resume analysis and therapy.

## Technologies Used

-   Next.js (React framework)
-   TypeScript
-   Tailwind CSS
-   ShadCN UI (Component library)
-   Firebase (Authentication)
-   Genkit (AI integration)
-   Lucide React (Icons)
-   React Hook Form & Zod (Form handling and validation)
```
