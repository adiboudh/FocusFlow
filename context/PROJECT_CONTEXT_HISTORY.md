# FocusFlow Project Context History

## Session: Initial Development & Refinement (Up to Current Interaction)

**Project Name**: FocusFlow

**Core Objective**: To develop a sophisticated productivity web application named FocusFlow, designed to help users maintain deep concentration. Key elements include a managed focus timer, an immersive and futuristic user interface, and integrated tools to minimize context switching and enhance learning.

**Technology Stack**:
*   Frontend: Next.js (App Router), React
*   UI: ShadCN UI components, Tailwind CSS
*   AI/Backend Logic: Genkit (for AI-powered features)
*   External APIs: Google Cloud Vision API (for PDF text extraction)

**Key Features & Development Milestones**:

1.  **Core Session Management**:
    *   **Timer Mechanics**: Implemented a configurable session timer (default 25 minutes). The timer operates only when the application is in fullscreen mode and the browser tab is active. It pauses if fullscreen is exited or the tab becomes inactive and resumes when conditions are met.
    *   **Strict Focus Rules**: Enforced a limit of 3 tab switches per session, with a maximum of 2 minutes away from the tab per switch. Violation of these rules leads to an automatic full session reset.
    *   **Reset Functionality**: A "Neural Reset" button allows manual session reset at any time. Automatic reset occurs on rule violations. Resets clear timer, themes, quiz data, and tab count, and also exit fullscreen.
    *   **Duration Configuration**: Session duration can be adjusted via a settings panel. Initially, a popover was used for direct timer click editing, but this was reverted to using the main settings panel for a more integrated feel.

2.  **User Interface & Styling**:
    *   **Theme**: Established a "22nd Century" futuristic dark theme using the Roboto Slab font (previously Orbitron). The theme features a deep space radial gradient background for the body, a primary color of cyan, and magenta as an accent.
    *   **Layout**: The main application interface and ancillary pages (`/features`, `/blogs`, `/study-material`) are designed for a full-page spread, providing a cohesive, borderless look. The main app card uses a `holographic-panel-shadow` effect.
    *   **Header**: Implemented a responsive header.
        *   Desktop: Displays the "FocusFlow" title, text links for "Features," "Blogs," and "Study Material," and icons for Fullscreen toggle and Settings.
        *   Mobile: Uses a `HamburgerMenu` component consolidating navigation and controls. The hamburger menu transforms into an 'X' icon to close the settings panel when it's open.
    *   **Visual Enhancements**: Incorporated gradient text for titles/timer, animated progress bar, shimmering effects on panels (e.g., motivational prompt), and light-sweep hover effects on buttons. A scanning light effect is present on the timer display.

3.  **Integrated Tools (Main Content Area)**:
    *   **`TimerDisplay` & `ProgressDisplay`**: Core UI elements for session timing. The timer scrolls with content in fullscreen mode (not sticky).
    *   **`MotivationalMessage`**: Displays random quotes from a predefined internal list (removed Genkit API call for this).
    *   **`FocusChatBox`**: Integrated Gemini AI chat assistant, usable during active, fullscreen sessions.
    *   **`NotesQuizGenerator` (PDF Quiz)**:
        *   Allows PDF uploads (client-side limit set to 10MB to manage API payload sizes).
        *   Uses a server action (`process-pdf-quiz-action.ts`) that calls the Google Cloud Vision API (`files:annotate` endpoint) to extract text from the PDF.
        *   The extracted text is then processed by a Genkit flow (`quiz-flow.ts`) to generate a quiz (5-10 questions, user-selectable difficulty, focused on logical MCQs).
    *   **`YouTubePlayer`**: For embedding and watching YouTube videos.
    *   **`PdfViewer`**: For uploading and viewing PDF documents. Includes an internal fullscreen option specifically for the PDF content itself.

4.  **Immersive Themes**:
    *   **Selection UI**: Appears at the bottom of the main interface when a session is primed and the app is in fullscreen mode.
    *   **Predefined Themes**: "T:0 Majestic Crane," "T:1 Autumn Calm," "T:2 Forest Light," using Pexels background images.
    *   **Custom Theme Upload**: Users can upload an image, which creates a "My Theme" option. `next/image` is configured for Pexels, and `<img>` tags are used for data URLs (custom themes).
    *   **`ThemeEnvironmentView`**: When a theme is selected, this component renders *inside* the main fullscreen `Card`, replacing its usual content. It displays the chosen theme's image full-page with the `TimerDisplay` and an "Exit Theme View" button overlaid.
    *   The main focus timer's operation is independent of whether an immersive theme is active, still relying on the app's overall fullscreen status and tab activity.

5.  **Quiz System**:
    *   **`QuizPromptDialog`**: Appears after the session timer ends, offering a topic-based quiz.
    *   **`NotesQuizGenerator`**: Provides on-demand PDF-based quizzes.
    *   **`QuizDisplay`**: Component for presenting quiz questions (MCQ format) and displaying results.
    *   **Genkit Flow (`quiz-flow.ts`)**: Updated to generate logical MCQs with specific formatting instructions, including ensuring questions are distinct.

6.  **Ancillary Pages**:
    *   `/features`, `/blogs`, `/study-material`: Implemented as full-page styled placeholder pages, consistent with the main app's theme.

7.  **Technical Enhancements & Fixes**:
    *   **Google Analytics**: Integrated with Measurement ID `G-X7BWBJ2NZ2`.
    *   **Error Handling**: Addressed numerous React rendering errors (e.g., "indicatorClassName" for progress bar, prop type issues, "setState in render" for toasts by deferring toast calls).
    *   **Parsing Errors**: Resolved JavaScript parsing errors caused by stray text in component files.
    *   **PDF Viewer**: Debugged and fixed visibility issues, especially in relation to fullscreen mode changes and layout complexities. Ensured reliable display with fixed height for the iframe container in normal view.
    *   **Immersive Themes**: Refined rendering logic to ensure themes display correctly within the app's fullscreen state, preventing automatic fullscreen exit and black screen issues. This involved ensuring `ThemeEnvironmentView` renders *inside* the fullscreen `Card`.
    *   **PDF Quiz Generation**: Fixed Genkit schema issues (`z.literal` vs. `z.string` for API compatibility) and improved error message propagation from the server action to the UI.
    *   **API Limits**: Adjusted PDF upload size limits to prevent Google Vision API payload errors.
    *   **Console Cleanup**: Removed debug `console.log` statements, retaining `console.error` and `console.warn` for server-side actions.
    *   **Firebase Deployment**: Addressed and configured `firebase.json` to manage Cloud Run `maxInstances` and `cpu` to stay within project quotas.

**User Preferences & Key Decisions Noted**:
*   The timer and progress bar should scroll with the content when the main app is in fullscreen mode (this is the current behavior).
*   The structure and functionality of the immersive theme selection area (appearing at the bottom when a session is primed and app is fullscreen) and the custom theme upload feature should be preserved unless specific changes are requested.
*   Removed features: Pledge/payment simulation, local music player, typing affirmation step.

This history aims to capture the evolution and current state of the FocusFlow project.

## Session: Navbar Refactor & Context System Activation (Current Interaction - Tue Jul 30 2024 07:12:49 GMT-0700 (Pacific Daylight Time))

**Features & Enhancements**:

*   **Unified Navbar Implementation**:
    *   **`AppHeader.tsx` Component**: Created a new reusable header component (`src/components/focus-flow/AppHeader.tsx`) to provide a consistent navigation bar across all pages.
        *   The header's height was slightly reduced (padding adjusted to `p-3`).
        *   The "FocusFlow" title in the header now consistently links to the homepage (`/`).
        *   Includes text links for "Features," "Blogs," and "Study Material" on desktop.
        *   Conditionally renders interactive controls (Fullscreen, Settings icons) based on whether their handler functions are provided. This allows these controls to be present but non-functional or omitted on static pages.
    *   **`HamburgerMenu.tsx` Update**: Modified the mobile hamburger menu (`src/components/focus-flow/HamburgerMenu.tsx`) to conditionally render its "Controls" section (Settings, Fullscreen) only if the necessary `toggleSettings` prop (and implicitly others) is passed. This aligns with the new `AppHeader`'s behavior.
    *   **Integration**: The new `AppHeader` was integrated into:
        *   `src/components/focus-flow/FocusFlowApp.tsx` (main application page, with all interactive props).
        *   `src/app/features/FeaturesClient.tsx`
        *   `src/app/blogs/BlogsClient.tsx`
        *   `src/app/study-material/StudyMaterialClient.tsx`
        *   `src/app/blogs/[id]/BlogPostClient.tsx`
        (The client components for static pages pass `isMobile` but omit interactive props for the header controls).

**Bug Fixes**:

*   **`FocusFlowApp.tsx` Parsing Error**: Resolved a JavaScript parsing error ("Unexpected token `div`. Expected jsx identifier") in `src/components/focus-flow/FocusFlowApp.tsx`. The error was caused by a syntax issue immediately preceding the main `return` statement of the component. The file was cleaned to ensure correct syntax.

**Project Management**:

*   **Context Persistence System**: Initiated the use of the context persistence system (`/context/PROJECT_CONTEXT_HISTORY.md` and `/context/PROJECT_PROGRESS.md`) to maintain session continuity. This interaction marks the first update to these files.

## Session: Blog Content Integration & Session Extension Feature (Current Interaction - Tue Jul 30 2024 10:14:48 GMT-0700 (Pacific Daylight Time))

**Features & Enhancements**:

*   **Localized Blog Content Integration**:
    *   Replaced the existing blog data in `src/lib/blogData.ts` with three new, detailed, publication-ready blog posts for China, Japan, and Korea.
    *   The content for each post was converted from a mixed text/markdown format into structured, semantic HTML, including headings, lists, and tables.
    *   The `BlogPost` interface was updated to include an optional `faqSchema` property.
    *   The provided JSON-LD FAQ schema for each post was parsed and included in the respective blog data object.

*   **Session Extension Prompt**:
    *   Implemented a new feature to prompt the user to extend their focus session when the timer reaches 5% of its total duration.
    *   **`useTimer.ts` Hook**: Enhanced with a new `extendTimer` method to add time to the current session and `durationSeconds` state to track the total session length accurately.
    *   **`SessionExtensionPrompt.tsx` Component**: Created a new, self-contained component to display the extension prompt. It appears in the middle-right of the screen, includes an input for the number of minutes, and automatically dismisses after a timeout if ignored.
    *   **`FocusFlowApp.tsx` Integration**:
        *   Added logic to `FocusFlowApp` to track when the 5% threshold is crossed and trigger the prompt's visibility.
        *   The prompt is correctly rendered within the main fullscreen element (`cardRef`) to ensure it's visible in all modes.
        *   Implemented handler functions (`handleSessionExtend`, `handleDeclineExtension`) to connect the prompt's actions back to the timer logic.
        *   Refined the UI so that the main timer remains visible when the extension prompt is active.

**Bug Fixes & Refinements**:

*   **Fullscreen Scrolling Behavior**: Addressed multiple user requests to refine scrolling in fullscreen mode. The final, stable implementation ensures that the `CardHeader` is sticky at the top, while all other content below it (including the `TimerDisplay`, `ProgressDisplay`, and all tools) scrolls together as a single block.
*   **Timer Visibility during Immersive Theme**: Fixed a bug where the session timer would pause upon entering an immersive theme. The timer now correctly continues to run, reflecting its state in the `ThemeEnvironmentView` overlay.
*   **Timer Reset Click**: Confirmed that the timer reset confirmation dialog appears correctly when the timer is clicked in an active session, regardless of fullscreen status.
*   **`ReferenceError` Fix**: Corrected a typo (`my-2` instead of `'my-2'`) in `FocusFlowApp.tsx` that was causing a `ReferenceError: my is not defined`.

## Session: "Mind Arena" Game Section & SEO (Current Interaction - Tue Jul 30 2024 12:20:00 GMT-0700 (Pacific Daylight Time))

**Features & Enhancements**:

*   **"Mind Arena" Game Section**:
    *   Added a new "Games" link to the primary navigation in `AppHeaderContent.tsx` and `HamburgerMenu.tsx`, directing to a new `/games` page.
    *   **`/games` Hub Page**: Created a new page (`src/app/games/GamesClient.tsx`) to serve as a hub, listing available mind games.
    *   **"Speed Math Challenge"**: Implemented a new game at `/games/speed-math`. This features three escalating levels of difficulty, timed rounds, a scoring system, and a UI consistent with the FocusFlow futuristic theme.
    *   **"Circle Memory Challenge"**: Implemented a second game at `/games/circle-memory`. This memory game features multiple levels with increasing pattern length and speed, and includes a one-time replay option per task. The game's interactive circle was enlarged for better usability.

*   **Sitemap Generation**:
    *   Created `src/app/sitemap.ts` to automatically generate a `sitemap.xml` for improved SEO.
    *   The sitemap includes all static pages (`/`, `/features`, `/blogs`, etc.), dynamic blog post pages, and the new game pages (`/games`, `/games/speed-math`, `/games/circle-memory`).

**Bug Fixes & Refinements**:

*   **Footer Removal**: Removed footer elements from the cards on the `/blogs` and `/games` list pages for a cleaner, more streamlined design. The "Read Article" / "Play Game" links are now integrated directly into the card content.

## Session: Blog Content Refactor & Expansion (Current Interaction - Tue Jul 30 2024 14:00:00 GMT-0700 (Pacific Daylight Time))

**Features & Enhancements**:

*   **Blog Content Architecture**:
    *   Migrated all blog post content from `blogData.ts` into individual, semantic HTML files located in `src/lib/blog-content/`. This improves content management and organization.
    *   Updated the page generation logic in `src/app/blogs/[id]/page.tsx` to read from these new static HTML files using `fs.readFileSync`.
*   **Blog Styling**:
    *   Installed and configured the `@tailwindcss/typography` plugin to provide professional, consistent styling for blog post content.
    *   Applied the `prose` classes in `BlogPostClient.tsx` to automatically style the HTML content, ensuring proper formatting for headings, lists, tables, and paragraphs that match the site's theme.
*   **New Blog Content**:
    *   Added a new blog post targeting a **German audience**: "Digitales Lernen für das Abitur," providing study strategies for German high school students.
    *   Added a new blog post targeting a **US audience**: "Mastering the SAT & ACT," offering advanced focus and stamina-building techniques for standardized tests.
    *   Updated `blogData.ts` with metadata and FAQ schemas for the new articles.

**Bug Fixes & Refinements**:

*   **Blog Post Layout**: Removed a redundant sticky sub-header from the individual blog post pages (`BlogPostClient.tsx`) to create a cleaner and more immersive reading experience.

## Session: SEO Overhaul, Bug Fixes & Content Enrichment (Current Interaction - Tue Jul 30 2024 17:00:00 GMT-0700 (Pacific Daylight Time))

**Features & Enhancements**:

*   **Comprehensive SEO Overhaul**:
    *   Enriched all pages (`/`, `/features`, `/blogs`, `/study-material`, `/games`, and all dynamic pages) with detailed, keyword-rich metadata for titles and descriptions.
    *   Implemented robust JSON-LD structured data (Schema.org) across the site: `Organization` and `WebSite` schemas in the root layout, `SoftwareApplication` on the homepage, and `Article` schema on all blog/study material pages. This helps search engines understand the content and context of the site.
    *   Added detailed Open Graph and Twitter Card metadata for rich social media sharing.
    *   Corrected `hreflang` attributes in `layout.tsx` to the JSX-compliant `hrefLang`.
*   **Content Enrichment & Internal Linking**:
    *   Significantly expanded the "Mastering the SAT & ACT" blog post and the "JEE Main & Advanced" study material page with over 1200 words each, including new sections, data tables, and expert quotes to increase authority.
    *   Added relevant images (as placeholders) with proper `alt` text to all blog posts and study materials to improve engagement and multimedia SEO.
    *   Implemented a "You Might Also Like" section in `BlogPostClient.tsx` that dynamically displays two random, related posts, strengthening the site's internal linking structure.
    *   Replaced placeholder images with high-quality, relevant images provided by the user and sourced from the internet.
*   **Sticky Timer in Fullscreen**:
    *   Modified `FocusFlowApp.tsx` to make the `TimerDisplay` component sticky at the top of the screen with a blurred background when the app is in fullscreen mode and a session is active. The progress bar and other content now scroll underneath it.
*   **New Long-Form Blog Content**:
    *   Created four new, in-depth blog posts (each >1200 words) to serve as cornerstone content for SEO.
    *   Topics: "The Neuroscience of Deep Focus," "A-Level Exam Domination: A 3-Month Strategic Revision Plan," "Beyond Pomodoro: Advanced Time Management Techniques," and "Managing Cognitive Load."
    *   Each post is well-structured with headings, lists, tables, and images.
    *   Updated `blogData.ts` to include metadata for all new posts.

**Bug Fixes & Refinements**:

*   **Hydration Errors**: Resolved React hydration errors by ensuring client-side-only hooks (`useIsMobile`, `useTheme`) do not cause a mismatch between server and client renders. `useEffect` is now used to safely access `window` and `localStorage` after the initial render.
*   **Accessibility Fixes**: Addressed accessibility warnings by adding `aria-label` attributes to the `Progress` bar and the `Slider` thumb in `ProgressDisplay.tsx` and `NotesQuizGenerator.tsx`, respectively, ensuring they are properly announced by screen readers.
*   **Import Errors**: Corrected typos in import statements, changing `useMobile` to the correct `useIsMobile` in `FocusFlowApp.tsx` and `BlogPostClient.tsx`.
