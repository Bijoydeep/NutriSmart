# NutriSmart - AI-Powered Smart Food Choice Web App

NutriSmart is an interactive, smart solution designed to help individuals—such as students, gym users, and busy professionals—make better food choices and build healthier eating habits. By leveraging available user behavior and contextual inputs, NutriSmart provides personalized AI-driven recommendations, progress tracking, and an interactive chatbot experience.

---

## Architecture & Approach

This application is built as a **Single Page Application (SPA)** using **Vanilla HTML, CSS, and JavaScript**. 

### Why Vanilla Tech Stack?
We deliberately bypassed heavy frameworks (like React or Angular) and backend server requirements (like Node.js or Python Flask) to ensure maximum accessibility. 
- **Zero-Setup Deployment:** The application can run entirely in any modern web browser straight from the file system.
- **High Performance:** Without heavy DOM-diffing libraries, the custom DOM manipulation is lightweight, ensuring snappy, instant page transitions.
- **Maintainability:** The codebase is split into three clean layers: Structure (`index.html`), Presentation (`css/style.css`), and Logic (`js/main.js` & `js/data.js`).

### UI/UX Design System
The visual approach focuses on a **premium, dark-mode-first aesthetic**.
- **Glassmorphism:** We used translucent background cards with background-blur (`backdrop-filter`) to create depth and hierarchy.
- **Dynamic Gradients:** Accent colors (Emerald Green, Violet, and Blue) are applied as gradients to typography and progress indicators to give the app a modern, AI-centric feel.
- **Micro-interactions:** Buttons and cards feature smooth hover states (`transform: translateY`) to make the interface feel alive and responsive.

---

## Core Logic & How It Works

### 1. Client-Side Routing (The SPA Engine)
Instead of loading new HTML pages, `index.html` contains all the sections of the application hidden by default (`display: none;`). 
- When a user clicks a navigation link, the `navigateTo(pageId)` function in `main.js` is triggered.
- It removes the `.active` class from all sections and applies it only to the requested section, applying a smooth fade-in CSS animation.

### 2. State Management & Authentication Simulation
- **Dynamic Auth Switcher:** The `switchAuth(type)` function dynamically restructures the authentication form, revealing the "Full Name" input only when the user intends to Sign Up.
- **Data Capture & Injection:** Upon submission (`handleAuth()`), the script intercepts the form, prevents page reload (`e.preventDefault()`), and captures the user's name. If no name is provided, it intelligently parses the email address to extract a username.
- **UI Update:** It then seamlessly injects this name into the DOM (the Navigation Bar profile logo and the Dashboard greeting) before routing the user to their customized Dashboard.

### 3. Interactive Tracking Components
- **Water Tracker:** Handled by a simple integer state (`waterCount`). Clicking "Add Glass" increments the state and triggers `renderWaterTracker()`, which dynamically generates Phosphor Icon elements (`<i>`) and applies a `.filled` class based on the current count.

### 4. AI & Data Simulation
- **Data Decoupling:** All dynamic data (Meals, Budget Expenses, Chatbot responses) is stored in a structured JSON-like format in `js/data.js`. This makes updating the app's content extremely easy without touching the core logic.
- **Chatbot Logic:** The `sendMessage()` function in `main.js` captures user input, appends it to the chat container as a user bubble, and simulates network latency with a `setTimeout()`. It then randomly selects an AI response from `DUMMY_DATA.chatResponses` and appends it as an AI bubble, automatically scrolling to the newest message.

---

## Features

1. **Modern Home Page**: Visually stunning interface highlighting the value proposition for different target demographics.
2. **Smart Authentication**: Login/Signup interface that dynamically requests user details and adapts the global UI state.
3. **Personalized Dashboard**: Tracks daily calories via a CSS conic-gradient ring, health score, interactive water intake, and today's suggested meals.
4. **AI Recommendations**: A grid of meals tailored to the user's goals, complete with "AI Reasoning" tags.
5. **Budget Planner**: Track weekly grocery expenses with a dynamic progress bar showing remaining funds.
6. **AI Assistant**: A simulated conversational UI to answer nutrition queries.

---

## Setup & Running Locally

Because this web app runs purely on the client-side, **no backend server or complex build tools are required!**

### Instructions:
1. Open the folder containing the project files (`c:\Users\Arth\OneDrive\Desktop\WebApp`).
2. Double-click the `index.html` file to open it directly in any modern web browser (Chrome, Edge, Firefox, Safari).
3. Navigate seamlessly through all features using the top navigation bar.

---

## Project Structure

```text
WebApp/
├── index.html       # The main entry point containing all page structures
├── css/
│   └── style.css    # All styling, animations, dark mode variables, and glassmorphism
├── js/
│   ├── data.js      # The localized data store (Dummy data for AI meals and expenses)
│   └── main.js      # Core application logic (Routing, auth, DOM injection, chatbot)
└── README.md        # Comprehensive documentation
```

