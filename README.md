# Starter Project

A modern full-stack monorepo starter using React, Express, and TypeScript.

## Repository Information
- **Origin URL**: `https://github.com/ivan119/starter.git`

## Tech Stack

### Monorepo & Tooling
- **Manager**: `npm` workspaces
- **Process Manager**: `concurrently` (runs frontend and backend together)
- **Node Version**: `24.12.0` (pinned via `volta`)

### Frontend (`apps/client`)
- **Framework**: `React` (Vite + SWC)
- **State Management**: `Redux Toolkit`
- **Styling**: `Tailwind CSS`
- **Icons**: `Lucide React`
- **HTTP Client**: `Axios`
- **Language**: `TypeScript`

### Backend (`apps/server`)
- **Framework**: `Express.js` (v5)
- **ORM**: `Prisma`
- **Logging**: `Morgan`
- **CORS**: `cors`
- **Development**: `tsc-watch`
- **Language**: `TypeScript`

## Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (v24.12.0)
- [Volta](https://volta.sh/) (recommended for automatic version management)

### Installation
1. Clone the repository:
   ```bash
   git clone https://github.com/ivan119/starter.git
   cd starter
   ```
2. Install dependencies:
   ```bash
   npm install
   ```

### Running Locally
To start both the client and server in development mode:
```bash
npm run dev
```

### Build
To build both applications:
```bash
npm run build
```

## Project Structure
```
starter/
├── apps/
│   ├── client/      # Frontend application
│   └── server/      # Backend API
├── package.json     # Root package.json with workspaces
└── README.md
```
