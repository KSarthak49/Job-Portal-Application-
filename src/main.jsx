import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import { ThemeProvider } from './context/ThemeContext'
import { AuthProvider } from './context/AuthContext'
import { JobProvider } from './context/JobContext' // Import JobProvider

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ThemeProvider>
      <AuthProvider>
        <JobProvider> {/* Wrap it here! */}
          <App />
        </JobProvider>
      </AuthProvider>
    </ThemeProvider>
  </React.StrictMode>,
)