export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <header className="border-b border-slate-800 px-10 py-6">
        <h1 className="text-4xl font-bold text-cyan-400">
          ForgeOS
        </h1>

        <p className="text-slate-400 mt-2">
          Construction Intelligence Platform
        </p>
      </header>

      <section className="p-10">

        <h2 className="text-2xl font-semibold mb-8">
          Dashboard
        </h2>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">

          <div className="rounded-xl bg-slate-900 p-6 border border-slate-800">
            <h3 className="text-cyan-400 font-bold">
              Projects
            </h3>

            <p className="text-4xl mt-4 font-bold">
              0
            </p>
          </div>

          <div className="rounded-xl bg-slate-900 p-6 border border-slate-800">
            <h3 className="text-cyan-400 font-bold">
              Estimates
            </h3>

            <p className="text-4xl mt-4 font-bold">
              0
            </p>
          </div>

          <div className="rounded-xl bg-slate-900 p-6 border border-slate-800">
            <h3 className="text-cyan-400 font-bold">
              Active Bids
            </h3>

            <p className="text-4xl mt-4 font-bold">
              0
            </p>
          </div>

          <div className="rounded-xl bg-slate-900 p-6 border border-slate-800">
            <h3 className="text-cyan-400 font-bold">
              Assemblies
            </h3>

            <p className="text-4xl mt-4 font-bold">
              0
            </p>
          </div>

        </div>

        <div className="mt-12">

          <button className="rounded-lg bg-cyan-500 hover:bg-cyan-400 px-8 py-4 text-lg font-semibold text-black">
            + New Project
          </button>

        </div>

      </section>

    </main>
  );
}