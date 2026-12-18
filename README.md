---
project: Todo-App-React-Node
author: Leo Gurdian
created: Feb 16, 2026
lastUpdated: Dec 18, 2026
---

# Todo-App-React-Node

A modern todo application built with React, Node.js, and Express. It supports user authentication, todo management with inline editing, filtering, sorting, browser persistence, and server persistence through JSON-backed API requests.

## Features

- User authentication (register/login)
- Create, read, update, and delete tasks
- Inline editing with Save/Cancel
- Filter by status (All/Active/Completed)
- Sort by created, edited, title, or status
- Automatic React UI updates after API operations
- Persistent authentication and task UI state with localStorage
- Server-side task persistence in `api/data.json`
- Status messages (no popups)
- Responsive design

## Quick Start

### Prerequisites
- Node.js v26.15.1+ (LTS)
- npm

### Installation & Run

```bash
# Install dependencies
npm install

# Run both server and client
npm run dev

# Or run separately:
npm run dev:server  # Backend on http://localhost:3000
npm run dev:client  # Frontend on http://localhost:5173
```

### Build for Production
```bash
npm run build
```

The frontend API URL is configured with `VITE_API_URL` in `client/env/.env.local` and `client/env/.env.production`. It defaults to `http://localhost:3000` in the React code.

## Tech Stack

- **Frontend**: React 19, Vite, React Context API
- **Backend**: Express.js, Node.js
- **Data**: localStorage (browser state), JSON file (server data)
- **Auth**: Bearer token authentication

## Project Structure

```
├── api/
│   ├── backend.js              # Express server
│   └── data.json               # User and task data
├── client/
│   ├── components/             # Shared layout and task UI components
│   ├── context/                # Authentication context
│   ├── env/.env.local          # Frontend API configuration
│   ├── features/               # Authentication and dashboard features
│   ├── hooks/                  # Custom hooks
│   ├── styles/                 # Application styles
│   ├── App.jsx                 # Main application component
│   └── main.jsx                # React entry point
├── index.html                  # Vite HTML entry; loads client/main.jsx
├── vite.config.js
└── package.json
```

## Site Map / Flow Graph
```mermaid
graph TD
    A["Landing / Auth Card"] -->|"Register"| B["Account Created"]
    A -->|"Sign in"| C["Session Active"]
    C --> D["Todo Dashboard"]
    D --> E["Add Todo"]
    D --> F["Inline Edit Todo"]
    D --> G["Mark Complete"]
    D --> H["Filters & Sorting"]
    G --> I["Item Confetti"]
    D --> J["All Completed"]
    J --> K["Global Confetti"]
    D --> L["Logout"]
    L --> A
```

## API Endpoints

**Authentication:**
- `POST /register` - Create account
- `POST /login` - Login user
- `POST /logout` - Logout user
- `GET /me` - Get current user

**Tasks** (all require Bearer token):
- `GET /tasks` - Get all tasks
- `POST /tasks` - Create task
- `PUT /tasks/:id` - Update task
- `DELETE /tasks/:id` - Delete task

## Notes

- For development only (passwords stored in plain text)
- Authentication and task UI state are stored in localStorage
- Server data is loaded from and saved to `api/data.json`
- React provides immediate UI updates after successful API calls; there is no WebSocket or push-based real-time synchronization
- The Vite frontend entry is `client/main.jsx`
- `src/main.jsx` exists but is not the entry referenced by `index.html`

## License

[![License: ISC](https://img.shields.io/badge/License-ISC-blue.svg)](https://opensource.org/licenses/ISC)

This project is licensed under the [ISC License](./LICENSE).
