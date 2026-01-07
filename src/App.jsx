function App() {
  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 font-sans">
      {/* Navbar */}
      <nav className="p-6 flex justify-between items-center max-w-6xl mx-auto">
        <h1 className="text-2xl font-bold text-blue-400 tracking-tighter">
          ZEL.DEV
        </h1>
        <div className="space-x-6 text-sm font-medium">
          <a href="#about" className="hover:text-blue-400">
            Tentang
          </a>
          <a href="#projects" className="hover:text-blue-400">
            Proyek
          </a>
          <a
            href="mailto:email@kamu.com"
            className="bg-blue-600 px-4 py-2 rounded-lg text-white"
          >
            Kontak
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="py-20 text-center max-w-3xl mx-auto">
        <h2 className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight">
          Membangun Pengalaman Digital yang{" "}
          <span className="text-blue-500">Luar Biasa.</span>
        </h2>
        <p className="text-slate-400 text-lg mb-10">
          Halo, saya Zel. Seorang Frontend Developer yang fokus pada pembuatan
          website modern menggunakan React dan Tailwind.
        </p>
      </header>

      {/* Project Card */}
      <section id="projects" className="max-w-6xl mx-auto p-6 pb-20">
        <h3 className="text-2xl font-bold mb-8">Proyek Terbaru</h3>
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-slate-800 p-8 rounded-3xl border border-slate-700 hover:border-blue-500 transition">
            <span className="text-blue-400 text-sm font-bold uppercase">
              Web App
            </span>
            <h4 className="text-2xl font-bold mt-2">Personal Portfolio</h4>
            <p className="text-slate-400 mt-4">
              Website portofolio responsif yang dibangun dengan Vite dan
              dideploy ke Vercel.
            </p>
          </div>
          {/* Tambah card lain di sini */}
        </div>
      </section>
    </div>
  );
}

export default App;
