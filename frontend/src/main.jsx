import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

// 1. Import BrowserRouter và AuthProvider
import { BrowserRouter } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext.jsx' // Nhớ kiểm tra đúng đường dẫn thư mục nhé

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {/* 2. Bọc BrowserRouter ngoài cùng để cấp quyền điều hướng cho toàn App */}
    <BrowserRouter>
      {/* 3. Bọc AuthProvider ở trong để cấp State User cho toàn App */}
      <AuthProvider>
        <App />
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>,
)