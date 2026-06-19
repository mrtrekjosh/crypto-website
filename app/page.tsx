export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white">
      <section className="mx-auto flex min-h-screen max-w-5xl flex-col items-center justify-center px-6 text-center">
        <p className="mb-4 rounded-full border border-emerald-500/30 px-4 py-2 text-sm text-emerald-400">
          Verified crypto access platform
        </p>

        <h1 className="mb-6 text-5xl font-bold tracking-tight md:text-7xl">
          CryptoVault
        </h1>

        <p className="mb-8 max-w-2xl text-lg text-zinc-400">
          A secure crypto website where users sign up, confirm their email,
          and access a private dashboard.
        </p>

        <div className="flex flex-col gap-4 sm:flex-row">
          <a
            href="/signup"
            className="rounded-xl bg-emerald-500 px-8 py-4 font-bold text-black hover:bg-emerald-400"
          >
            Create Account
          </a>

          <a
            href="/login"
            className="rounded-xl border border-zinc-700 px-8 py-4 font-bold hover:border-emerald-500"
          >
            Login
          </a>
        </div>
      </section>
    </main>
  )
}