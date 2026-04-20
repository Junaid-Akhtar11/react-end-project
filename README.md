# Residue Project

A production-ready React application built with **Vite**, **Tailwind CSS**, and **Firebase**. This project implements a secure authentication flow with protected routing and centralized state management.

## 🚀 Live Deployment
- **Production URL:** [https://react-end-project.vercel.app/](https://react-end-project.vercel.app/)

## 🛠️ Technical Stack
- **Frontend:** React (Vite)
- **Styling:** Tailwind CSS + PostCSS
- **Backend/Auth:** Firebase
- **State Management:** React Context API (`AuthContext`)
- **Routing:** React Router DOM

## 📂 Project Structure
- `src/components`: Reusable UI elements like `Navbar` and `ProtectedRoute`.
- `src/context`: Authentication state management.
- `src/pages`: Main views (`Home`, `Dashboard`, `Login`, `Signup`).
- `src/services`: Firebase configuration and initialization.
- `src/hooks`: Custom React hooks for modular logic.

## ✨ Key Features
- **Firebase Auth:** Complete Signup and Login logic.
- **Protected Routes:** Unauthorized users are automatically redirected from the Dashboard to the Login page.
- **Persistent Sessions:** The `AuthContext` ensures the user remains logged in across page refreshes.
- **Responsive Design:** Fully mobile-responsive layout built with Tailwind utility classes.

## ⚙️ Development Setup

1. **Clone and Install:**
   ```bash
   git clone [https://github.com/Junaid-Akhtar11/react-end-project.git](https://github.com/Junaid-Akhtar11/react-end-project.git)
   cd react-end-project
   npm install
