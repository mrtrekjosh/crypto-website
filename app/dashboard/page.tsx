'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'

export default function DashboardPage() {
  const [email, setEmail] = useState('')

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      if (!data.user) window.location.href = '/login'
      else setEmail(data.user.email || '')
    })
  }, [])

  async function logout() {
    await supabase.auth.signOut()
    window.location.href = '/'
  }

  return (
    <main className="min-h-screen bg-black p-6 text-white">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold text-emerald-400">
              CryptoVault
            </h1>
            <p className="mt-2 text-zinc-400">Logged in as {email}</p>
          </div>

          <button
            onClick={logout}
            className="rounded-lg bg-red-500 px-5 py-3 font-bold hover:bg-red-400"
          >
            Logout
          </button>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-emerald-500/30 bg-zinc-950 p-6">
            <p className="text-zinc-400">Portfolio Value</p>
            <h2 className="mt-3 text-3xl font-bold">$0.00</h2>
          </div>

          <div className="rounded-2xl border border-emerald-500/30 bg-zinc-950 p-6">
            <p className="text-zinc-400">Verified Status</p>
            <h2 className="mt-3 text-3xl font-bold text-emerald-400">
              Active
            </h2>
          </div>

          <div className="rounded-2xl border border-emerald-500/30 bg-zinc-950 p-6">
            <p className="text-zinc-400">Assets Tracked</p>
            <h2 className="mt-3 text-3xl font-bold">0</h2>
          </div>
        </div>

        <div className="mt-8 rounded-2xl border border-zinc-800 bg-zinc-950 p-6">
          <h2 className="text-2xl font-bold">Your Crypto Dashboard</h2>
          <p className="mt-3 text-zinc-400">
            Soon we can add live coin prices, wallet connect, portfolio tracking,
            staking cards, and an admin panel.
          </p>
        </div>
      </div>
    </main>
  )
}