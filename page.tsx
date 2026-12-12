 "use client";

import { useEffect, useMemo, useState } from "react";

type ModuleItem = { icon: string; title: string; desc: string; tag: string; color: string };
const modules: ModuleItem[] = [
  { icon: "🛍️", title: "Marketplace", desc: "Temukan produk lokal dan toko pilihan.", tag: "Belanja", color: "blue" },
  { icon: "🏪", title: "MBUL Business", desc: "Kelola toko, stok, kasir, dan laporan.", tag: "Bisnis", color: "violet" },
  { icon: "💼", title: "Pekerjaan", desc: "Cari lowongan dan peluang kerja.", tag: "Karier", color: "green" },
  { icon: "🛠️", title: "Jasa", desc: "Temukan tenaga ahli di sekitar Anda.", tag: "Layanan", color: "orange" },
  { icon: "🎓", title: "Pendidikan", desc: "Belajar keterampilan dan materi baru.", tag: "Belajar", color: "cyan" },
  { icon: "✨", title: "AI Assistant", desc: "Bantu ide, tulisan, dan pekerjaan harian.", tag: "Produktivitas", color: "pink" },
  { icon: "👥", title: "Komunitas", desc: "Berbagi informasi dan terhubung.", tag: "Sosial", color: "yellow" },
  { icon: "📦", title: "Pesanan Saya", desc: "Pantau pesanan dan aktivitas Anda.", tag: "Aktivitas", color: "slate" },
];

const quickStats = [
  { label: "Layanan tersedia", value: "8", icon: "◈" },
  { label: "Satu akun", value: "Terpadu", icon: "◎" },
  { label: "Akses", value: "24/7", icon: "◷" },
];

export default function Home() {
  const [active, setActive] = useState("Beranda");
  const [query, setQuery] = useState("");
  const [saved, setSaved] = useState<string[]>([]);
  const [toast, setToast] = useState("");
  const [name, setName] = useState("Pengguna");
  const [showProfile, setShowProfile] = useState(false);

  useEffect(() => {
    try {
      const s = localStorage.getItem("mbul-saved");
      if (s) setSaved(JSON.parse(s));
      const n = localStorage.getItem("mbul-name");
      if (n) setName(n);
    } catch {}
  }, []);

  const filtered = useMemo(() => modules.filter(m =>
    `${m.title} ${m.desc} ${m.tag}`.toLowerCase().includes(query.toLowerCase())
  ), [query]);

  function notify(message: string) {
    setToast(message);
    window.setTimeout(() => setToast(""), 2600);
  }
  function toggleSave(title: string) {
    const next = saved.includes(title) ? saved.filter(x => x !== title) : [...saved, title];
    setSaved(next);
    localStorage.setItem("mbul-saved", JSON.stringify(next));
    notify(next.includes(title) ? `${title} ditambahkan ke favorit` : `${title} dihapus dari favorit`);
  }
  function updateName(value: string) {
    setName(value);
    localStorage.setItem("mbul-name", value);
  }

  return (
    <main className="app-shell">
      <aside className="sidebar">
        <a className="brand" href="#" onClick={() => setActive("Beranda")}>
          <span className="brand-mark">M</span><span>MBUL<span className="brand-light"> ONE</span><small>SUPER APP</small></span>
        </a>
        <div className="side-label">MENU UTAMA</div>
        {["Beranda", "Marketplace", "MBUL Business", "Pekerjaan", "Jasa", "Pendidikan", "AI Assistant", "Komunitas", "Pesanan Saya"].map((item, i) => (
          <button key={item} className={`nav-link ${active === item ? "active" : ""}`} onClick={() => { setActive(item); if (item !== "Beranda") notify(`${item} dipilih — modul demo`); }}>
            <span>{["⌂","▦","▣","▤","⚒","▱","✧","♧","▧"][i]}</span>{item}
          </button>
        ))}
        <div className="sidebar-bottom">
          <div className="help-card"><span>💡</span><b>Punya ide?</b><p>Bantu MBUL berkembang dengan masukan Anda.</p><button onClick={() => notify("Terima kasih! Saluran masukan akan diaktifkan pada tahap berikutnya.")}>Kirim masukan</button></div>
          <div className="side-foot">MBUL SUPER APP <span>v0.1.0 · Demo</span></div>
        </div>
      </aside>

      <section className="main-area">
        <header className="topbar">
          <div className="mobile-brand"><span className="brand-mark">M</span><b>MBUL ONE</b></div>
          <div className="breadcrumb">Workspace <span>/</span> <b>{active}</b></div>
          <div className="top-actions">
            <span className="status-pill"><i/> Sistem demo aktif</span>
            <button className="avatar" onClick={() => setShowProfile(!showProfile)} aria-label="Buka profil">{name.slice(0,1).toUpperCase()}</button>
            {showProfile && <div className="profile-pop"><b>Profil demo</b><label>Nama tampilan</label><input value={name} onChange={e => updateName(e.target.value)} /><small>Tersimpan di perangkat ini.</small></div>}
          </div>
        </header>

        <div className="content">
          <section className="welcome-row">
            <div><div className="eyebrow"><span/> EKOSISTEM DIGITAL TERPADU</div><h1>Selamat datang, {name}.</h1><p>Satu tempat untuk menemukan peluang, mengelola usaha, dan menjalani aktivitas digital.</p></div>
            <div className="date-chip">✦ <span>Ruang digital Anda</span></div>
          </section>

          <section className="hero">
            <div className="hero-copy">
              <div className="hero-kicker">KENALAN DENGAN MBUL SUPER APP</div>
              <h2>Banyak kebutuhan.<br/><em>Satu aplikasi.</em></h2>
              <p>Belanja, bisnis, pekerjaan, belajar, dan terhubung dengan komunitas dalam satu ekosistem yang terus berkembang.</p>
              <button className="primary-btn" onClick={() => document.getElementById("services")?.scrollIntoView({behavior:"smooth"})}>Jelajahi layanan <span>→</span></button>
            </div>
            <div className="hero-art" aria-hidden="true">
              <div className="orb orb-one"/><div className="orb orb-two"/>
              <div className="app-tile tile-main"><span>✦</span><b>MBUL</b><small>SUPER APP</small></div>
              <div className="float-tile tile-a">🛍️</div><div className="float-tile tile-b">💼</div><div className="float-tile tile-c">🎓</div><div className="float-tile tile-d">✨</div>
              <div className="orbit orbit-a"/><div className="orbit orbit-b"/>
            </div>
          </section>

          <section className="stats-grid">
            {quickStats.map(s => <div className="stat-card" key={s.label}><span className="stat-icon">{s.icon}</span><div><small>{s.label}</small><b>{s.value}</b></div></div>)}
          </section>

          <section className="section-head" id="services"><div><div className="eyebrow">EKOSISTEM MBUL</div><h2>Layanan untuk semua kebutuhan</h2><p>Pilih layanan untuk mulai menjelajahi MBUL SUPER APP.</p></div><span className="service-count">08 MODUL</span></section>
          <div className="search-row"><span>⌕</span><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Cari layanan, misalnya marketplace atau pekerjaan..." /><kbd>⌘ K</kbd></div>

          <div className="module-grid">
            {filtered.map((m, i) => <article className="module-card" key={m.title}>
              <div className="module-top"><div className={`module-icon ${m.color}`}>{m.icon}</div><button className={`save-btn ${saved.includes(m.title) ? "saved" : ""}`} onClick={() => toggleSave(m.title)} aria-label="Simpan favorit">{saved.includes(m.title) ? "♥" : "♡"}</button></div>
              <span className="module-tag">{m.tag}</span><h3>{m.title}</h3><p>{m.desc}</p>
              <button className="text-btn" onClick={() => { setActive(m.title); notify(`${m.title}: area ini masih dalam tahap pengembangan.`); }}>Buka layanan <span>↗</span></button>
            </article>)}
            {filtered.length === 0 && <div className="empty-state">Tidak ada layanan yang cocok dengan “{query}”.</div>}
          </div>

          <section className="bottom-banner"><div><span className="banner-icon">🚀</span><div><b>Ini baru permulaan.</b><p>MBUL SUPER APP akan terus bertambah dengan fitur yang benar-benar dibutuhkan pengguna.</p></div></div><span className="banner-note">BUILDING THE FUTURE</span></section>
          <footer><span>© 2026 MBUL SUPER APP</span><span>Dibuat untuk menghubungkan lebih banyak kemungkinan.</span><a href="mailto:halo@mbul.app">Hubungi kami</a></footer>
        </div>
      </section>

      <nav className="mobile-nav">
        {["Beranda","Marketplace","Pekerjaan","Jasa","Akun"].map((x,i)=><button key={x} className={active===x?"active":""} onClick={()=>{setActive(x);notify(`${x} dipilih — modul demo`);}}><span>{["⌂","▦","▤","⚒","◉"][i]}</span>{x}</button>)}
      </nav>
      {toast && <div className="toast">{toast}</div>}
    </main>
  );
}
