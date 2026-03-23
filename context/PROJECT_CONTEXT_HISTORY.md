# FocusFlow Project Context History

## Session: Initial Development & Refinement (Up to Current Interaction)

**Project Name**: FocusFlow

**Core Objective**: To develop a sophisticated productivity web application named FocusFlow, designed to help users maintain deep concentration. Key elements include a managed focus timer, an immersive and futuristic user interface, and integrated tools to minimize context switching and enhance learning.

**Technology Stack**:
*   Frontend: Next.js (App Router), React, Framer Motion
*   UI: ShadCN UI components, Tailwind CSS
*   AI/Backend Logic: Genkit (for AI-powered features)
*   Database & Auth: Firebase (Firestore, Auth)
*   External APIs: Google Cloud Vision API (for PDF text extraction)

**Key Features & Development Milestones**:

1.  **Core Session Management**:
    *   **Timer Mechanics**: Implemented a configurable session timer (default 25 minutes). The timer operates only when the application is in fullscreen mode and the browser tab is active. It pauses if fullscreen is exited or the tab becomes inactive and resumes when conditions are met.
    *   **Strict Focus Rules**: Enforced a limit of 3 tab switches per session, with a maximum of 2 minutes away from the tab per switch. Violation of these rules leads to an automatic full session reset.
    *   **Reset Functionality**: A "Neural Reset" button allows manual session reset at any time. Automatic reset occurs on rule violations. Resets clear timer, themes, quiz data, and tab count, and also exit fullscreen.
    *   **Duration Configuration**: Session duration can be adjusted via a settings panel.

2.  **User Interface & Styling**:
    *   **Theme**: Established a "22nd Century" futuristic dark theme using the Roboto Slab font. The theme features a deep space radial gradient background for the body, a primary color of cyan, and magenta as an accent.
    *   **Major UI/UX Overhaul**:
        *   **Redesigned Navbar**: Re-implemented `Navbar.tsx` with a more modern, minimalist, and professional aesthetic, featuring cleaner lines and subtle hover effects.
        *   **Dynamic "Apple-style" Landing Page**: Completely overhauled the landing page (`page.tsx`) to be a dynamic, storytelling experience. Implemented scroll-triggered animations (fade-ins, slide-ups) using `framer-motion` for a premium and engaging user journey.
        *   **Custom Cursor**: Introduced a global, custom circular cursor (`CustomCursor.tsx`) to add a unique and polished touch to the entire application. The cursor provides interactive feedback by changing its appearance on hover over links and buttons.

3.  **Integrated Tools (Main Content Area)**:
    *   **`TimerDisplay` & `ProgressDisplay`**: Core UI elements for session timing.
    *   **`MotivationalMessage`**: Displays random quotes from a predefined internal list.
    *   **`FocusChatBox`**: Integrated Gemini AI chat assistant.
    *   **`NotesQuizGenerator` (PDF Quiz)**: Allows PDF uploads, uses Google Cloud Vision API for text extraction, and a Genkit flow for quiz generation.
    *   **`YouTubePlayer`** & **`PdfViewer`**: For embedding and viewing external content.

4.  **Immersive Themes**:
    *   Selection UI for predefined and custom image-based themes.
    *   `ThemeEnvironmentView` renders selected theme full-page inside the main fullscreen card.

5.  **Quiz System**:
    *   `QuizPromptDialog` for post-session topic-based quiz.
    *   `QuizDisplay` for presenting questions and results.

6.  **"Mind Arena" Game Section**:
    *   Added a `/games` page with "Speed Math", "Circle Memory", and "Pattern Path" cognitive challenges.
    -   All games have been restyled to match the main application's futuristic theme.

7.  **Firebase & Real-Time Features**:
    *   **Authentication**: Full integration of Firebase Auth for user sign-up/sign-in with Google and Email/Password.
    *   **Leaderboard**: A real-time leaderboard (`/leaderboard`) tracking user focus hours on a weekly and monthly basis, built on Firestore.
    *   **Chat Groups**: A full-stack, real-time public chat system. Users can create password-protected groups, see a list of groups, and join to chat. Anonymous participation is also enabled.

8.  **Technical Enhancements & Fixes**:
    *   Addressed numerous React rendering errors, state management issues, and API errors.
    *   Resolved Firestore permission errors by providing and explaining correct security rules.
    *   Fixed a `ChunkLoadError` on the landing page by refactoring it into a Next.js Server Component with a separate Client Component for animations, significantly improving performance.

**User Preferences & Key Decisions Noted**:
*   The timer and progress bar should scroll with the content when the main app is in fullscreen mode (this is the current behavior).
*   Navbar links for "Blogs" and "IIT Patna" are now commented out to simplify the UI but remain accessible via direct links.

This history aims to capture the evolution and current state of the FocusFlow project.
