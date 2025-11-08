'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import './Login.css'   

export default function LoginPage() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const router = useRouter()

  const handleLogin = (e) => {
    e.preventDefault()
    if (username === 'admin' && password === '1234') {
      localStorage.setItem('isLoggedIn', 'true')
      router.push('/Todo')
    } else {
      alert('Invalid credentials')
    }
  }

  return (
     <>
     <h1 className="text-6xl font-bold mb-6">Welcome to My Todo App</h1>
    <div className="login-container">
      
      <h2 className="">Login</h2>
      <form onSubmit={handleLogin} className="login-form">
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="login-input"
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="login-input"
          required
        />
        <button type="submit" className="login-button">
          Login
        </button>
      </form>
    </div></>
  )
}
