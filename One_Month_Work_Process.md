# Master's Project: 1-Month Work Process Log
**Project Title:** AI-Based Shared Market (NexMarket)
**Developer:** Aryan Ugale
**Methodology:** Agile (1-Week Sprints)

This document outlines the daily progress and development lifecycle over a standard 4-week (20 working days) development period for the NexMarket prototype.

---

## Sprint 1: Planning, Research & Infrastructure setup
*Focus: Defining technical boundaries, researching AI algorithms in P2P markets, and scaffolding the application.*

- **Day 1:** Met with advisor (simulated) to define the scope of the project. Formulated the core problem statement regarding P2P market friction.
- **Day 2:** Conducted Literature Review on Semantic Search and Computer Vision moderation tools. Drafted the initial abstract for the Research Paper.
- **Day 3:** System Architecture planning. Drew UML diagrams and defined the Cloud Microservice approach. Decided on React (Vite) + Tailwind CSS + Firebase.
- **Day 4:** Environment Setup. Installed Node.js dependencies, initialized the local Vite environment, and configured Tailwind CSS standard stylesheets.
- **Day 5:** Sprint Review. Created the core `package.json` and basic directory structure (`/src/components`). 

---

## Sprint 2: Frontend Engineering & UI/UX Development
*Focus: Building the cutting-edge "Glassmorphism" interface to meet premium project standards.*

- **Day 6:** Drafted UI/UX Wireframes. Began coding `App.jsx` and `index.css` to implement the dark-mode aesthetic and animated background gradients.
- **Day 7:** Developed the `Header.jsx` component. Implemented responsive navigation states and simulated user icons.
- **Day 8:** Developed the `Hero.jsx` component. Added micro-animations (`animate-float`) and wrote the project value proposition for the landing screen.
- **Day 9:** Built the `Features.jsx` component to outline the specific Academic Machine Learning concepts (Content-Based ML, Cloud Native Analytics).
- **Day 10:** Sprint Review. Completed the `ProductGrid.jsx` static UI. Mapped hardcoded `MOCK_PRODUCTS` to test responsiveness on mobile and desktop.

---

## Sprint 3: Cloud Backend Integration (Firebase)
*Focus: Moving from a static prototype to a genuine cloud-connected web application.*

- **Day 11:** Google Cloud Platform Configuration. Generated a new Firebase Project and extracted the secure `firebaseConfig` keys.
- **Day 12:** Auth Implementation. Connected the `Header.jsx` to Firebase Authentication. Successfully tested the Google OAuth Popup flow.
- **Day 13:** State Management. Updated React state hooks (`onAuthStateChanged`) to dynamically change the UI when a user logs in or out.
- **Day 14:** Database Rules & Setup. Created the Firestore Database. Configured security rules to `Test Mode` (`allow read, write: if true`) to allow rapid prototyping.
- **Day 15:** Sprint Review. Integrated `ProductGrid.jsx` heavily with `firebase/firestore`. Wrote functions to pull data asynchronously from the cloud instead of local memory.

---

## Sprint 4: Data Seeding, Error Handling, & Documentation
*Focus: Finalizing the user flow, handling edge cases, and completing academic documentation.*

- **Day 16:** Built the "Seed Database Mocks" feature allowing the frontend to push thousands of bytes of data directly to the Cloud to populate the platform.
- **Day 17:** UI Polish & Bug Fixing. Added explicit JavaScript `alerts()` to catch Firebase permission errors and gracefully fall back to local mock data if the cloud fails.
- **Day 18:** Final Review of Codebase. Cleaned up unused imports, optimized Tailwind CSS classes, and verified all Node dependencies were up to date without critical vulnerabilities.
- **Day 19:** Academic Writing. Completed the 6-page `Research_Paper.md` format focusing on the integration of NLP algorithms. 
- **Day 20:** Project Wrap-up. Finalized the `Project_Report.md`. Prepared system demonstration workflows for the final college staff presentation.  
