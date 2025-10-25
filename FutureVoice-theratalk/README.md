
# FutureVoice

FutureVoice is a Next.js application designed to assist students with AI-powered career guidance based on resume analysis and provide conversational AI therapy for stress relief. It uses Firebase for user authentication and Genkit for its AI capabilities.

## Getting Started

### Prerequisites

- Node.js (version 18.x or later recommended)
- npm or yarn
- A Firebase project

### Setup

1.  **Clone the repository (if applicable) or use this as your starting point.**

2.  **Install dependencies:**
    ```bash
    npm install
    # or
    yarn install
    ```

3.  **Set up Firebase:**
    *   Create a Firebase project at [https://console.firebase.google.com/](https://console.firebase.google.com/).
    *   In your Firebase project, go to **Project settings** > **General**.
    *   Under "Your apps", click the **Web** icon (`</>`) to add a web app.
    *   Register your app and Firebase will provide you with a `firebaseConfig` object.
    *   Enable **Email/Password authentication**: Go to **Authentication** > **Sign-in method** tab, and enable the Email/Password provider.

4.  **Configure Environment Variables:**
    *   Create a file named `.env.local` in the root of your project.
    *   Copy the contents of your `firebaseConfig` object into `.env.local` like this:
        ```env
        NEXT_PUBLIC_FIREBASE_API_KEY="YOUR_API_KEY_FROM_FIREBASE_CONFIG"
        NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN="YOUR_AUTH_DOMAIN_FROM_FIREBASE_CONFIG"
        NEXT_PUBLIC_FIREBASE_PROJECT_ID="YOUR_PROJECT_ID_FROM_FIREBASE_CONFIG"
        NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET="YOUR_STORAGE_BUCKET_FROM_FIREBASE_CONFIG"
        NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID="YOUR_MESSAGING_SENDER_ID_FROM_FIREBASE_CONFIG"
        NEXT_PUBLIC_FIREBASE_APP_ID="YOUR_APP_ID_FROM_FIREBASE_CONFIG"

        # If you are using Google AI Studio for Genkit models locally, add your API key:
        # GOOGLE_API_KEY="YOUR_GOOGLE_AI_STUDIO_API_KEY"
        ```
    *   Replace the placeholder values with your actual Firebase project configuration.

5.  **Run the development server:**
    ```bash
    npm run dev
    # or
    yarn dev
    ```
    The application should now be running, typically at `http://localhost:9002`.

## Core Features

-   **Resume-based Career Pathing**: AI-powered career guidance based on resume analysis. Upload your resume (PDF, DOCX, TXT) to get personalized suggestions, skills analysis, and a resume score.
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
