import express from "express"
import cors from "cors"
import cookieParser from "cookie-parser"

// Initialize the Express application instance
const app = express()

// Global Middlewares Configuration

// 1. Cross-Origin Resource Sharing (CORS) Configuration
app.use(cors({
    origin: process.env.CORS_ORIGIN, // Restrict API access to your trusted frontend domain
    credentials: true                // Allow cookies/auth headers to be sent to/from the frontend
}))

// 2. Body Parsers (Security-Hardened)
app.use(express.json({ limit: "16kb" }))             // Parse JSON data, capping payload at 16kb to prevent DoS attacks
app.use(express.urlencoded({ extended: true, limit: "16kb" })) // Parse URL-encoded/form data, including nested objects

// 3. Static Asset Router
app.use(express.static("public")) // Serves public files (images, PDFs, icons) directly from the /public folder

// 4. Secure Cookie Engine
app.use(cookieParser()) // Allows the server to securely read and set cookies on the client's browser

// routes import 

import userRouter from './routes/user.routes.js'

// routes declaration
app.use("/api/v1/users",userRouter)

// http://localhost:8000/api/v1/users
export { app }