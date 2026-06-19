'use client'

import { useState } from 'react'
import { supabase } from '@/lib/supabase'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')

  async function login() {
    setMessage('')

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })

    if (error) {
      setMessage(error.message)
    } else {
      window.location.href = '/dashboard'
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-black px-6 text-white">
      <div className="w-full max-w-md rounded-2xl border border-emerald-500/30 bg-zinc-950 p-8">
        <h1 className="mb-2 text-3xl font-bold">Login</h1>
        <p className="mb-6 text-zinc-400">Access your CryptoVault dashboard.</p>

        <input
          className="mb-4 w-full rounded-lg border border-zinc-700 bg-zinc-900 px-4 py-3"
          placeholder="Email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          className="mb-6 w-full rounded-lg border border-zinc-700 bg-zinc-900 px-4 py-3"
          placeholder="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          onClick={login}
          className="w-full rounded-lg bg-emerald-500 py-3 font-bold text-black hover:bg-emerald-400"
        >
          Login
        </button>

        {message && <p className="mt-5 text-sm text-red-400">{message}</p>}
      </div>
    </main>
  )
}