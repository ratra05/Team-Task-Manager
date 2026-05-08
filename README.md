# Team Task Manager

A full-stack web application designed for teams to create projects, assign tasks, and track progress, featuring role-based access control (Admin vs Member).

## 🚀 Features
- **Authentication**: Secure Signup and Login functionality using JWT.
- **Role-Based Access Control**:
  - `ADMIN`: Can create projects, create tasks, assign tasks to members, and update any task.
  - `MEMBER`: Can view projects and update the status of tasks assigned specifically to them.
- **Dashboard**: Overview of tasks categorized by status (To Do, In Progress, Done).
- **Projects & Tasks Management**: Complete REST APIs and UI to manage relationships between Users, Projects, and Tasks.
- **Premium UI**: Built with React and styled using modern Vanilla CSS with glassmorphism effects.

## 🛠 Tech Stack
- **Frontend**: React (Vite), TypeScript, React Router, Vanilla CSS, Lucide Icons.
- **Backend**: Node.js, Express.js, TypeScript.
- **Database**: SQLite (managed via Prisma ORM). Easy to transition to PostgreSQL.
- **Authentication**: JSON Web Tokens (JWT) & bcrypt.

## 📦 Running Locally

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd team-task-manager
   ```

2. **Install & Run**
   This project is configured as a monorepo. We provided a single command to install all dependencies and start the backend (which serves the frontend):
   ```bash
   npm run build
   npm start
   ```
   *Alternatively, you can run the backend and frontend separately for development:*
   - **Backend**: `cd backend && npm install && npm run dev`
   - **Frontend**: `cd frontend && npm install && npm run dev`

3. **Open your browser**
   Navigate to `http://localhost:5000` (or the port specified by Vite if running separately).

## 🌐 Deployment to Railway

This repository is optimized for **1-click deployment on Railway**!

1. Commit and push this entire repository to GitHub.
2. Go to [Railway.app](https://railway.app/), create an account, and click **New Project** -> **Deploy from GitHub repo**.
3. Select this repository.
4. Railway will automatically detect the root `package.json`, run `npm run build` (which builds both the frontend and backend), and then run `npm start`.
5. Once deployed, Railway will generate a live URL for your app.
6. *Note: Since this uses a local SQLite database file, data might reset upon redeployments on Railway's ephemeral file system. For a production-ready database, you can switch the Prisma schema to use PostgreSQL.*

## 🎥 Demo Video Guide

For your 2-5 min demo video, follow this flow:
1. **Introduction**: Show the Live URL and mention the tech stack (React + Express + Prisma).
2. **Signup/Login**: Register a new user and login.
3. **Role Demonstration**:
   - Log in as an **Admin** to show creating a new project and assigning a task.
   - Log in as a **Member** to show their view (Dashboard with assigned tasks) and how they can change a task's status.
4. **Dashboard**: Show how the dashboard updates the task counts when a status changes.
5. **Code & API**: Briefly show your code structure (Backend APIs with JWT middleware, Prisma Schema, Frontend React components).
