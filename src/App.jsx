import { useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route, Link, useNavigate, useParams } from 'react-router-dom'
import axios from 'axios'
import './index.css'
import './App.css'
import './Dashboard.css'

// ============================================
// SHARED COMPONENTS
// ============================================
// Variabel global untuk Secret Tap agar tidak kereset saat komponen unmount
let secretClickCount = 0;
let secretClickTimer = null;

function Navbar({ isDashboard = false }) {
  const [scrolled, setScrolled] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleLogoClick = (e) => {
    // Prevent default anchor behavior immediately so it doesn't interrupt rapid clicking
    e.preventDefault();
    
    if (!isDashboard) {
      secretClickCount += 1;
      
      if (secretClickCount >= 5) {
        secretClickCount = 0; // Reset
        clearTimeout(secretClickTimer);
        navigate('/dashboard');
        return; 
      }

      // Reset hitungan jika tidak diklik lagi dalam 2 detik
      clearTimeout(secretClickTimer);
      secretClickTimer = setTimeout(() => {
        secretClickCount = 0;
      }, 2000);
    }
    
    // Normal behavior: navigate to home and scroll to top
    if (window.location.pathname !== '/') {
      navigate('/');
    }
    window.scrollTo(0,0);
  }

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="navbar-inner">
        <Link to="/" className="navbar-logo" onClick={handleLogoClick}>
          <img src="/mockups/logo.png" alt="Alveza Logo" style={{ width: '40px', height: '40px', borderRadius: '10px', objectFit: 'cover' }} />
          <div>
            <span className="logo-text">Alveza</span>
            <span className="logo-sub">Digital</span>
          </div>
        </Link>

        {!isDashboard && (
          <ul className="navbar-nav">
            <li><Link to="/" onClick={() => window.scrollTo(0,0)}>Beranda</Link></li>
            <li><Link to="/layanan" onClick={() => window.scrollTo(0,0)}>Layanan</Link></li>
            <li><Link to="/produk" onClick={() => window.scrollTo(0,0)}>Produk</Link></li>
            <li><Link to="/teknologi" onClick={() => window.scrollTo(0,0)}>Teknologi</Link></li>
            <li><Link to="/galeri" onClick={() => window.scrollTo(0,0)}>Galeri UI/UX</Link></li>
            <li><Link to="/kontak" onClick={() => window.scrollTo(0,0)}>Kontak</Link></li>
          </ul>
        )}

        <div className="navbar-cta">
          {isDashboard ? (
            <Link to="/" className="btn-secondary" style={{ padding: '8px 24px' }}>
              ← Kembali ke Web
            </Link>
          ) : (
            <>
              <Link to="/ai-workspace" className="btn-secondary" style={{ padding: '8px 24px', marginRight: '12px' }}>
                Coba AI Gratis ✨
              </Link>
              <Link to="/kontak" className="btn-primary" id="nav-cta-btn">
                Mulai Proyek ✦
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  )
}

// ============================================
// LANDING PAGE COMPONENTS (Same as before)
// ============================================
function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-bg" />
      <div className="hero-grid" />
      <div className="hero-orb-1" />
      <div className="hero-orb-2" />
      <div className="hero-orb-3" />
      <div className="hero-content">
        <div className="hero-badge"><span className="badge">✦ Software House Premium Indonesia</span></div>
        <h1 className="hero-title">
          <span className="line-1">Kami Membangun</span>
          <span className="line-2">Digital Excellence.</span>
        </h1>
        <p className="hero-subtitle">
          Alveza Digital hadir untuk mentransformasi visi bisnis Anda menjadi produk digital kelas dunia — dari aplikasi web, mobile, hingga sistem enterprise yang scalable.
        </p>
        <div className="hero-actions">
          <a href="#kontak" className="btn-primary">Konsultasi Gratis 🚀</a>
          <a href="#layanan" className="btn-secondary">Lihat Layanan →</a>
        </div>
      </div>
    </section>
  )
}

function Services() {
  const services = [
    { icon: '🌐', bg: 'service-icon-bg-1', title: 'Web Application', desc: 'Membangun aplikasi web modern, cepat, dan responsif.' },
    { icon: '🤖', bg: 'service-icon-bg-4', title: 'AI Integration', desc: 'Mengintegrasikan kecerdasan buatan ke dalam bisnis Anda (OpenAI, Gemini).' }
  ]
  return (
    <section className="section services" id="layanan">
      <div className="container">
        <div className="section-header">
          <span className="badge">✦ Layanan Kami</span>
          <h2 style={{ marginTop: '20px' }}>Layanan <span className="gradient-text">Digital Premium</span></h2>
        </div>
        <div className="services-grid" style={{ gridTemplateColumns: 'repeat(2, 1fr)' }}>
          {services.map((s, i) => (
            <div className="service-card" key={i}>
              <div className={`service-icon ${s.bg}`}>{s.icon}</div>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-bottom">
        <p>© 2026 Alveza Digital. Dibangun dengan ❤️ dan semangat keluarga di Indonesia.</p>
      </div>
    </footer>
  )
}

function Features() {
  const features = [
    { title: 'Desain Premium', desc: 'UI/UX modern dengan efek glassmorphism & animasi mulus.' },
    { title: 'Super Cepat', desc: 'Dibangun dengan Vite & React untuk performa maksimal.' },
    { title: 'Keamanan Data', desc: 'Sistem arsitektur backend kokoh dengan Node.js & MySQL.' },
    { title: 'AI Ready', desc: 'Siap diintegrasikan dengan RAG AI (OpenAI, Gemini, dll).' }
  ]
  return (
    <section className="section" id="keunggulan">
      <div className="container">
        <div className="section-header">
          <span className="badge">✦ Mengapa Kami?</span>
          <h2 style={{ marginTop: '20px' }}>Keunggulan <span className="gradient-text">Alveza</span></h2>
        </div>
        <div className="services-grid" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
          {features.map((f, i) => (
            <div className="service-card" key={i} style={{ padding: '20px' }}>
              <h3 style={{ fontSize: '18px', marginBottom: '10px' }}>{f.title}</h3>
              <p style={{ fontSize: '14px' }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Products() {
  const [products, setProducts] = useState([])
  const [selectedCategory, setSelectedCategory] = useState('Semua Kategori')
  const navigate = useNavigate()
  
  useEffect(() => {
    axios.get('http://localhost:3000/api/products')
      .then(res => {
        const filtered = res.data.filter(p => p.category !== 'Template')
        setProducts(filtered)
      })
      .catch(err => console.error(err))
  }, [])

  if (products.length === 0) return null

  // Extract unique categories for the dropdown
  const categories = ['Semua Kategori', ...new Set(products.map(p => p.category))]
  
  // Filter products based on selected category
  const displayedProducts = selectedCategory === 'Semua Kategori' 
    ? products 
    : products.filter(p => p.category === selectedCategory)

  return (
    <section className="section" id="produk">
      <div className="container">
        <div className="section-header">
          <span className="badge">✦ Software & Ekosistem</span>
          <h2 style={{ marginTop: '20px' }}>Produk <span className="gradient-text">Unggulan</span></h2>
        </div>

        {/* CATEGORY FILTER DROPDOWN */}
        <div style={{ display: 'flex', justifyContent: 'center', marginTop: '30px' }}>
          <div style={{ position: 'relative', width: '100%', maxWidth: '300px' }}>
            <select 
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              style={{
                width: '100%',
                padding: '15px 20px',
                appearance: 'none',
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(255,255,255,0.2)',
                borderRadius: '12px',
                color: 'white',
                fontSize: '16px',
                cursor: 'pointer',
                outline: 'none',
                boxShadow: '0 5px 15px rgba(0,0,0,0.2)',
                fontWeight: 'bold'
              }}
            >
              {categories.map((cat, i) => (
                <option key={i} value={cat} style={{ color: 'black' }}>
                  {cat}
                </option>
              ))}
            </select>
            {/* Custom Arrow Icon */}
            <div style={{ position: 'absolute', right: '20px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', fontSize: '12px', color: 'rgba(255,255,255,0.7)' }}>
              ▼
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', gap: '40px', flexWrap: 'wrap', marginTop: '40px' }}>
          {displayedProducts.length === 0 ? (
            <p style={{ color: 'rgba(255,255,255,0.5)', textAlign: 'center', width: '100%' }}>Belum ada produk di kategori ini.</p>
          ) : (
            displayedProducts.map((p) => (
              <div key={p.id} style={{ background: 'rgba(255,255,255,0.02)', borderRadius: '24px', border: '1px solid rgba(255,255,255,0.1)', overflow: 'hidden', cursor: 'pointer', transition: 'transform 0.3s', width: '100%', maxWidth: '380px' }} className="service-card" onClick={() => navigate('/produk/' + p.id)}>
                <div style={{ width: '100%', height: '220px', background: p.image ? `url(${p.image}) center/cover` : 'linear-gradient(45deg, #0f172a, #1e293b)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  {!p.image && <span style={{ fontSize: '60px' }}>📦</span>}
                </div>
                <div style={{ padding: '30px' }}>
                  <span className="provider-tag" style={{ display: 'inline-block', marginBottom: '15px', background: 'rgba(255,45,66,0.1)', color: '#ff2d42' }}>{p.version || p.category}</span>
                  <h3 style={{ fontSize: '28px', marginBottom: '15px' }}>{p.name}</h3>
                  <p style={{ fontSize: '15px', color: 'rgba(255,255,255,0.7)', marginBottom: '25px', lineHeight: '1.6' }}>{p.description}</p>
                  <button className="btn-primary" style={{ width: '100%', padding: '15px', fontSize: '16px' }}>
                    Lihat Detail & Download 🚀
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  )
}

function TemplateGallery() {
  const [selectedApp, setSelectedApp] = useState(null)

  const apps = [
    {
      id: 1,
      title: "Super App E-Commerce",
      category: "Marketplace & Toko Online",
      image: "/gallery/ecommerce.png",
      tagline: "Sistem Toko Online Setara Shopee & Tokopedia",
      description: "Tingkatkan penjualan bisnis Anda dengan aplikasi E-Commerce kelas enterprise. Tidak perlu lagi jualan manual via chat, biarkan sistem yang bekerja 24 jam untuk Anda.",
      features: [
        "Keranjang Belanja Pintar & Wishlist",
        "Integrasi Payment Gateway Otomatis (BCA, Mandiri, QRIS, e-Wallet)",
        "Hitung Ongkos Kirim Otomatis (JNE, J&T, SiCepat, dll)",
        "Sistem Flash Sale & Kode Promo Voucher",
        "Notifikasi WhatsApp Otomatis ke Pembeli",
        "Dashboard Laporan Penjualan Real-time"
      ],
      target: "Toko Retail, Distributor, Brand Fashion, Skincare, Reseller Besar.",
      price: "Mulai dari Rp 4.500.000 (Bisa Cicil)",
      time: "14 - 21 Hari Kerja"
    },
    {
      id: 2,
      title: "Super App Ojek & Food",
      category: "Ride Hailing & Delivery",
      image: "/gallery/ridehailing.png",
      tagline: "Buat 'Gojek' Versi Anda Sendiri",
      description: "Punya armada motor/mobil atau ingin buat layanan pesan antar makanan di daerah Anda? Aplikasi ini siap mewujudkan mimpi Anda menjadi raja layanan on-demand lokal.",
      features: [
        "Aplikasi Terpisah: User, Driver, dan Merchant/Restoran",
        "Live Tracking Maps (Lacak Driver Real-time)",
        "Sistem Saldo & Dompet Digital (E-Wallet Lokal)",
        "Auto-Dispatch (Pencarian Driver Terdekat)",
        "Menu Kasbon / Cicilan (Opsional)",
        "Admin Panel untuk Pantau Transaksi & Pendapatan"
      ],
      target: "Pengusaha Transportasi Lokal, Komunitas Ojek, Layanan Pesan Antar Makanan.",
      price: "Mulai dari Rp 12.000.000 (Bisa Cicil)",
      time: "30 - 45 Hari Kerja"
    },
    {
      id: 3,
      title: "Smart POS & Kasir",
      category: "Manajemen Toko & Kasir",
      image: "/gallery/pos.png",
      tagline: "Tinggalkan Cara Manual, Beralih ke Sistem Cerdas",
      description: "Aplikasi kasir (Point of Sale) modern yang dirancang khusus untuk meminimalkan kebocoran dana dan memaksimalkan kecepatan pelayanan.",
      features: [
        "Transaksi Cepat via Barcode Scanner",
        "Support Cetak Struk Bluetooth Thermal",
        "Manajemen Stok Real-time (Peringatan Stok Habis)",
        "Multi-Cabang & Multi-Kasir",
        "Laporan Laba/Rugi & Shift Kasir",
        "Akses Owner via Smartphone (Bisa pantau dari rumah)"
      ],
      target: "Minimarket, Cafe, Restoran, Toko Baju, Apotek, Bengkel.",
      price: "Mulai dari Rp 1.800.000 (Paket UMKM)",
      time: "7 - 14 Hari Kerja"
    },
    {
      id: 4,
      title: "EduSmart LMS",
      category: "Sistem Manajemen Sekolah",
      image: "/gallery/school.png",
      tagline: "Digitalisasi Sekolah di Genggaman Tangan",
      description: "Ubah sekolah/yayasan Anda menjadi institusi modern dengan sistem informasi terpadu yang menghubungkan Guru, Siswa, dan Orang Tua.",
      features: [
        "Absensi Siswa & Guru via QR Code / GPS",
        "Portal Ujian Online (CBT) Anti Nyontek",
        "E-Raport & Rekap Nilai Otomatis",
        "Sistem Pembayaran SPP terintegrasi Payment Gateway",
        "Notifikasi WA ke Orang Tua jika anak bolos",
        "Materi & Tugas E-Learning"
      ],
      target: "Sekolah (SD-SMA), Kampus, Pesantren, Bimbingan Belajar (Bimbel).",
      price: "Mulai dari Rp 6.500.000 (Bisa Cicil)",
      time: "30 Hari Kerja"
    },
    {
      id: 5,
      title: "Clinic & Salon Booking",
      category: "Reservasi & Antrean",
      image: "/gallery/booking.png",
      tagline: "Bebas Antrean, Pelanggan Nyaman",
      description: "Berikan pengalaman VIP kepada pelanggan Anda. Sistem booking online yang mencegah penumpukan pelanggan di ruang tunggu dan mempermudah jadwal dokter/stylist.",
      features: [
        "Booking Jadwal Real-time (Pilih Hari & Jam)",
        "Pilih Dokter / Stylist Favorit",
        "Pengingat Booking Otomatis via WhatsApp (H-1 & Hari H)",
        "Manajemen Rekam Medis / Riwayat Perawatan Pelanggan",
        "Promo Membership & Poin Reward",
        "Pembayaran DP (Uang Muka) Online"
      ],
      target: "Klinik Kecantikan, Klinik Gigi, Salon Premium, Barbershop, Spa.",
      price: "Mulai dari Rp 3.500.000",
      time: "14 Hari Kerja"
    },
    {
      id: 6,
      title: "Sistem Manajemen Stok & Gudang",
      category: "Inventaris & Rantai Pasok",
      image: "/gallery/dashboard.png",
      tagline: "Kendali Penuh Atas Keluar-Masuk Barang",
      description: "Hentikan kerugian akibat barang hilang atau selisih stok! Aplikasi ini mencatat setiap pergerakan barang dengan akurat layaknya perusahaan multinasional.",
      features: [
        "Pencatatan Stok Masuk & Keluar Real-time",
        "Support Barcode Scanner & QR Code",
        "Peringatan Otomatis Stok Minimum (Hampir Habis)",
        "Laporan Barang Paling Laris (Best Seller)",
        "Notifikasi WhatsApp Otomatis ke Supplier",
        "Sistem Opname / Audit Stok Cepat"
      ],
      target: "Toko Sembako, Grosir, Apotek, Toko Sparepart, Fashion, Distributor Kecil.",
      price: "Mulai dari Rp 2.500.000 (Paket UMKM)",
      time: "14 Hari Kerja"
    },
    {
      id: 7,
      title: "Akuntansi UMKM Cerdas",
      category: "Keuangan & Akuntansi",
      image: "/gallery/finance.png",
      tagline: "Catat Keuangan Tanpa Pusing Rumus Excel",
      description: "Aplikasi keuangan revolusioner yang dirancang khusus untuk pengusaha UMKM. Anda tidak perlu paham akuntansi untuk bisa melihat laba bersih bisnis Anda.",
      features: [
        "Pencatatan Uang Masuk & Keluar Sederhana",
        "Manajemen Utang & Piutang (Buku Kasbon)",
        "Laporan Laba Rugi Real-time",
        "Pembuatan & Pengiriman Invoice PDF Otomatis",
        "Sinkronisasi Rekening Bank Terpilih",
        "Akses Multi-User (Owner, Kasir, Akuntan)"
      ],
      target: "Semua UMKM, Freelancer, Kontraktor Kecil, Jasa Konstruksi.",
      price: "Mulai dari Rp 2.500.000 (Paket UMKM)",
      time: "10 - 14 Hari Kerja"
    },
    {
      id: 8,
      title: "CRM & Auto-Follow Up WA",
      category: "Sales & Pemasaran",
      image: "/gallery/dashboard.png",
      tagline: "Kejar Calon Pembeli Sampai Closing!",
      description: "Ubah prospek dingin menjadi pelanggan setia. Sistem ini membantu tim sales Anda mengingat siapa yang harus di-follow up dan kapan waktunya via WhatsApp.",
      features: [
        "Database Pelanggan Terpusat & Terenkripsi",
        "Reminder Follow-up Otomatis (Jangan Biarkan Leads Basi)",
        "Template Chat Tersimpan & Customisasi Pesan",
        "Histori Komunikasi (Tahu Kapan Terakhir Chat)",
        "Broadcast Pesan Aman & Patuh Aturan Meta (Anti-Banned)",
        "Dashboard Konversi Sales (Win Rate)"
      ],
      target: "Tim Sales Properti, Dealer Mobil/Motor, Klinik, Kursus, Agen Asuransi.",
      price: "Mulai dari Rp 3.800.000",
      time: "14 - 21 Hari Kerja"
    },
    {
      id: 9,
      title: "Travel & Property Booking",
      category: "Perhotelan & Akomodasi",
      image: "/gallery/travel.png",
      tagline: "Sistem Booking Setara Traveloka & Agoda",
      description: "Kelola properti sewa Anda secara profesional. Dari cek ketersediaan kamar hingga invoice otomatis, semuanya dalam satu genggaman.",
      features: [
        "Kalender Okupansi Real-time (Cek Kamar Kosong)",
        "Sistem Booking Online & Pemilihan Kamar",
        "Pembayaran DP & Pelunasan via Payment Gateway",
        "Penerbitan Invoice & E-Ticket Otomatis",
        "Pengingat Tamu Menginap & Check-out via WA",
        "Laporan Pendapatan per Kamar/Properti"
      ],
      target: "Hotel Boutique, Homestay, Villa, Kost Eksklusif, Guest House.",
      price: "Mulai dari Rp 7.500.000 (Bisa Cicil)",
      time: "21 Hari Kerja"
    },
    {
      id: 10,
      title: "Laundry Management System",
      category: "Jasa & Layanan Lokal",
      image: "/gallery/service.png",
      tagline: "Sistem Kasir Khusus Pengusaha Laundry",
      description: "Tinggalkan nota kertas! Aplikasi ini akan melacak setiap pakaian pelanggan dari masuk, dicuci, disetrika, hingga siap diambil.",
      features: [
        "Input Order Kiloan & Satuan (Dry Clean, Karpet, dll)",
        "Tracking Status Cucian Real-time",
        "Cetak Nota & Label Barcode Anti-Air",
        "Notifikasi WA Otomatis Saat Pakaian Selesai",
        "Manajemen Komisi Karyawan (Tukang Cuci/Setrika)",
        "Laporan Omzet Harian & Bulanan"
      ],
      target: "Laundry Kiloan, Laundry Sepatu, Dry Cleaning Premium.",
      price: "Mulai dari Rp 1.500.000 (Paket UMKM)",
      time: "7 - 10 Hari Kerja"
    },
    {
      id: 11,
      title: "Smart Garage (Bengkel)",
      category: "Otomotif & Servis",
      image: "/gallery/service.png",
      tagline: "Kelola Bengkel Lebih Modern & Bebas Antre",
      description: "Manajemen bengkel menyeluruh yang mengurus jadwal mekanik, riwayat servis pelanggan, hingga ketersediaan suku cadang.",
      features: [
        "Booking Jadwal Servis Online",
        "Database Riwayat Kendaraan (Plat Nomor)",
        "Manajemen Stok Sparepart & Pelumas",
        "Pembuatan Invoice Servis & Suku Cadang",
        "Pengingat Servis Berkala (Ganti Oli) via WA",
        "Pembagian Komisi Mekanik Otomatis"
      ],
      target: "Bengkel Mobil/Motor Resmi, Bengkel Custom, Cuci Mobil/Motor.",
      price: "Mulai dari Rp 2.800.000",
      time: "14 Hari Kerja"
    },
    {
      id: 12,
      title: "HRIS & Smart Payroll",
      category: "SDM & Personalia",
      image: "/gallery/finance.png",
      tagline: "Kelola Karyawan Tanpa Drama",
      description: "Sistem HRD modern untuk melacak kehadiran, mengatur cuti, dan menghitung gaji bulanan hanya dengan sekali klik.",
      features: [
        "Absensi Selfie + GPS Location Tracking",
        "Pengajuan Cuti, Izin, & Sakit secara Online",
        "Perhitungan Gaji (Payroll) Otomatis",
        "Integrasi Uang Lembur, Tunjangan, & Potongan",
        "Penerbitan Slip Gaji Digital (PDF/Email)",
        "Manajemen Jadwal Shift Kerja"
      ],
      target: "Perusahaan Menengah, Pabrik Kecil, Retail Multi-Cabang, Startup.",
      price: "Mulai dari Rp 5.500.000",
      time: "14 - 21 Hari Kerja"
    },
    {
      id: 13,
      title: "Koperasi & Simpan Pinjam",
      category: "Keuangan Mikro",
      image: "/gallery/finance.png",
      tagline: "Sistem Koperasi Aman, Transparan & Akurat",
      description: "Gantikan buku besar dengan sistem cloud yang aman untuk mengelola perputaran dana anggota dengan akurasi matematis 100%.",
      features: [
        "Database Profil Anggota Koperasi",
        "Pencatatan Simpanan (Pokok, Wajib, Sukarela)",
        "Simulasi & Pengajuan Pinjaman",
        "Perhitungan Angsuran & Denda Keterlambatan",
        "Laporan Keuangan Khusus Koperasi (SHU)",
        "Portal Cek Saldo Mandiri untuk Anggota"
      ],
      target: "Koperasi Karyawan, Koperasi Syariah, BMT, Lembaga Simpan Pinjam.",
      price: "Mulai dari Rp 6.500.000 (Bisa Cicil)",
      time: "21 Hari Kerja"
    },
    {
      id: 14,
      title: "Field Task & Project Manager",
      category: "Manajemen Proyek",
      image: "/gallery/dashboard.png",
      tagline: "Pantau Pekerja Lapangan Secara Real-Time",
      description: "Tidak perlu lagi bertanya 'Sudah sampai mana kerjanya?'. Sistem ini melacak progres pekerjaan, foto bukti, dan lokasi tim secara live.",
      features: [
        "Penugasan (Task Assignment) ke Tim Lapangan",
        "Upload Foto Bukti Kerja beserta Titik GPS & Waktu",
        "Laporan Progres Harian & Mingguan",
        "Sistem Approval (Persetujuan Supervisor)",
        "Manajemen Anggaran Proyek (RAB)",
        "Timeline Gantt Chart & Milestone"
      ],
      target: "Kontraktor, Pemborong, Surveyor, Teknisi Pemasangan, Sales Lapangan.",
      price: "Mulai dari Rp 6.000.000",
      time: "21 Hari Kerja"
    },
    {
      id: 15,
      title: "Event & E-Ticketing",
      category: "Hiburan & Acara",
      image: "/gallery/travel.png",
      tagline: "Gelar Acara Sukses Tanpa Antrean Tiket",
      description: "Sistem penjualan tiket mandiri yang menyingkirkan calo dan mempermudah proses check-in peserta acara di hari H.",
      features: [
        "Landing Page Pendaftaran Event",
        "Pembayaran Online & Penerbitan E-Ticket (QR Code)",
        "Aplikasi Scanner QR Code untuk Petugas Check-in",
        "Pembatasan Kuota Peserta (Early Bird, Normal, VIP)",
        "Penerbitan E-Sertifikat Otomatis",
        "Laporan Penjualan Tiket Real-time"
      ],
      target: "Event Organizer (EO), Promotor Konser, Penyelenggara Seminar/Workshop.",
      price: "Mulai dari Rp 4.500.000",
      time: "14 - 21 Hari Kerja"
    },
    {
      id: 16,
      title: "Kursus & Bimbel Online (LMS)",
      category: "Pendidikan & Edukasi",
      image: "/gallery/school.png",
      tagline: "Mulai Bisnis Kursus Anda Go Nasional",
      description: "Berbeda dari sekolah formal, sistem ini dirancang khusus untuk lembaga kursus komersial agar mudah menjual materi dan memantau siswa.",
      features: [
        "Katalog Kelas Premium & Sistem Pembayaran",
        "Jadwal Kelas (Online Zoom/Offline)",
        "Modul Materi Interaktif & Video Pembelajaran",
        "Sistem Tryout / Kuis / Ujian Sertifikasi",
        "Laporan Perkembangan Siswa Terukur",
        "Sistem Afiliasi / Referral untuk Siswa"
      ],
      target: "Lembaga Kursus Bahasa, Bimbel, Tempat Pelatihan Skill, Akademi Olahraga.",
      price: "Mulai dari Rp 5.500.000",
      time: "30 Hari Kerja"
    },
    {
      id: 17,
      title: "Aesthetic Clinic Center",
      category: "Kesehatan & Kecantikan",
      image: "/gallery/service.png",
      tagline: "Solusi Elegan Untuk Klinik Kecantikan",
      description: "Bukan sekadar booking biasa. Aplikasi yang menjaga privasi rekam medis pelanggan dan menampilkan progres perawatan mereka dengan indah.",
      features: [
        "Database Pelanggan Eksklusif & History Treatment",
        "Galeri Foto Before-After (Privat per Pelanggan)",
        "Manajemen Paket Treatment & Penjualan Skincare",
        "Sistem Membership & Loyalty Point",
        "Jadwal Dokter Spesialis & Therapist",
        "Reminder Kunjungan Ulang via WhatsApp"
      ],
      target: "Klinik Kecantikan, Klinik Dermatologi, Spa & Skincare Premium.",
      price: "Mulai dari Rp 6.500.000",
      time: "21 Hari Kerja"
    }
  ]

  return (
    <section className="section" id="galeri" style={{ background: 'rgba(0,0,0,0.2)', position: 'relative' }}>
      <div className="container">
        <div className="section-header">
          <span className="badge">✦ Galeri & Inspirasi</span>
          <h2 style={{ marginTop: '20px' }}>Pilih <span className="gradient-text">Gaya Aplikasi Anda</span></h2>
          <p style={{ marginTop: '15px', color: 'rgba(255,255,255,0.6)', maxWidth: '600px', margin: '15px auto 0' }}>
            Jangan buat aplikasi dari nol. Jelajahi 17 Super App paling laris di Indonesia yang siap kami kustomisasi khusus untuk meroketkan omset bisnis Anda.
          </p>
        </div>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '30px', marginTop: '40px' }}>
          {apps.map((app) => (
            <div 
              key={app.id} 
              onClick={() => setSelectedApp(app)}
              style={{ 
                background: 'rgba(255,255,255,0.03)', 
                borderRadius: '20px', 
                border: '1px solid rgba(255,255,255,0.1)', 
                overflow: 'hidden', 
                cursor: 'pointer',
                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                boxShadow: '0 10px 30px rgba(0,0,0,0.3)'
              }} 
              className="gallery-card"
            >
              <div style={{ 
                width: '100%', 
                height: '240px', 
                background: `url(${app.image}) center/cover`, 
                display: 'flex', 
                alignItems: 'flex-end',
                position: 'relative'
              }}>
                <div style={{
                  position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
                  background: 'linear-gradient(to top, rgba(0,0,0,0.9), transparent)'
                }}></div>
                <div style={{ position: 'relative', padding: '20px', width: '100%' }}>
                  <span style={{ background: '#ff2d42', color: 'white', padding: '4px 10px', borderRadius: '20px', fontSize: '11px', fontWeight: 'bold' }}>
                    {app.category}
                  </span>
                  <h3 style={{ fontSize: '22px', margin: '10px 0 0', textShadow: '0 2px 4px rgba(0,0,0,0.5)' }}>{app.title}</h3>
                </div>
              </div>
              <div style={{ padding: '24px' }}>
                <p style={{ fontSize: '14px', color: 'rgba(255,255,255,0.7)', lineHeight: '1.6', marginBottom: '20px' }}>
                  {app.tagline}
                </p>
                <button className="btn-secondary" style={{ width: '100%', padding: '12px', fontSize: '14px', textAlign: 'center', border: '1px solid rgba(255,45,66,0.3)' }}>
                  Lihat Detail & Fitur ➔
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* MODAL POPUP SALES PAGE */}
      {selectedApp && (
        <div style={{
          position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
          background: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(10px)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          zIndex: 99999, padding: '20px'
        }}>
          <div style={{
            background: 'linear-gradient(145deg, #161622, #0d0d14)',
            border: '1px solid rgba(255,45,66,0.3)',
            borderRadius: '24px', width: '100%', maxWidth: '800px',
            maxHeight: '90vh', overflowY: 'auto', position: 'relative',
            boxShadow: '0 20px 60px rgba(0,0,0,0.5)'
          }}>
            {/* Tombol Close */}
            <button 
              onClick={() => setSelectedApp(null)}
              style={{
                position: 'absolute', top: '15px', right: '15px',
                background: 'rgba(255,255,255,0.1)', border: 'none',
                color: 'white', width: '40px', height: '40px',
                borderRadius: '50%', cursor: 'pointer', zIndex: 10,
                fontSize: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center'
              }}
            >
              ✕
            </button>

            {/* Header Image Modal */}
            <div style={{
              width: '100%', height: '300px',
              background: `url(${selectedApp.image}) center/cover`
            }}></div>

            {/* Konten Modal */}
            <div style={{ padding: '40px 30px' }}>
              <span style={{ color: '#ff2d42', fontSize: '14px', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '1px' }}>
                {selectedApp.category}
              </span>
              <h2 style={{ fontSize: '32px', marginTop: '10px', marginBottom: '15px' }}>{selectedApp.title}</h2>
              <p style={{ fontSize: '18px', color: '#00c8ff', marginBottom: '30px', fontWeight: '500' }}>
                "{selectedApp.tagline}"
              </p>

              <div style={{ fontSize: '16px', color: 'rgba(255,255,255,0.8)', lineHeight: '1.8', marginBottom: '40px' }}>
                {selectedApp.description}
              </div>

              <div style={{ background: 'rgba(0,0,0,0.4)', padding: '25px', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.05)', marginBottom: '30px' }}>
                <h3 style={{ fontSize: '20px', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                  ✨ Fitur Unggulan
                </h3>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '15px' }}>
                  {selectedApp.features.map((f, i) => (
                    <li key={i} style={{ display: 'flex', gap: '10px', fontSize: '15px', color: 'rgba(255,255,255,0.7)', alignItems: 'flex-start' }}>
                      <span style={{ color: '#ff2d42', marginTop: '2px' }}>✓</span> {f}
                    </li>
                  ))}
                </ul>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px', marginBottom: '40px' }}>
                <div style={{ flex: 1, minWidth: '200px', background: 'rgba(255,255,255,0.02)', padding: '20px', borderRadius: '12px' }}>
                  <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.5)', marginBottom: '5px' }}>TARGET PASAR</div>
                  <div style={{ fontSize: '14px', fontWeight: '500' }}>{selectedApp.target}</div>
                </div>
                <div style={{ flex: 1, minWidth: '200px', background: 'rgba(255,255,255,0.02)', padding: '20px', borderRadius: '12px' }}>
                  <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.5)', marginBottom: '5px' }}>ESTIMASI BIAYA & WAKTU</div>
                  <div style={{ fontSize: '16px', fontWeight: 'bold', color: '#ff2d42' }}>{selectedApp.price}</div>
                  <div style={{ fontSize: '14px', color: 'rgba(255,255,255,0.6)' }}>Pengerjaan: {selectedApp.time}</div>
                </div>
              </div>

              <a 
                href={`https://wa.me/628123456789?text=Halo%20Alveza%20Digital!%20Saya%20tertarik%20konsultasi%20untuk%20pembuatan%20${encodeURIComponent(selectedApp.title)}.`} 
                target="_blank" rel="noopener noreferrer"
                className="btn-primary" 
                style={{ 
                  display: 'block', width: '100%', padding: '20px', 
                  fontSize: '18px', textAlign: 'center', textDecoration: 'none',
                  background: 'linear-gradient(90deg, #ff2d42, #ff6b2d)',
                  boxShadow: '0 10px 20px rgba(255,45,66,0.3)',
                  fontWeight: 'bold', letterSpacing: '1px'
                }}
              >
                💬 Konsultasi via WhatsApp Sekarang
              </a>
              <p style={{ textAlign: 'center', fontSize: '13px', color: 'rgba(255,255,255,0.5)', marginTop: '15px' }}>
                Konsultasi 100% Gratis. Tidak ada paksaan untuk membeli.
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

function TrustedBy() {
  const [portfolios, setPortfolios] = useState([])
  
  useEffect(() => {
    axios.get('http://localhost:3000/api/portfolios')
      .then(res => setPortfolios(res.data))
      .catch(err => console.error(err))
  }, [])

  if (portfolios.length === 0) return null

  return (
    <section className="section" style={{ background: 'rgba(255,255,255,0.02)', padding: '60px 0' }}>
      <div className="container" style={{ textAlign: 'center' }}>
        <p style={{ color: 'rgba(255,255,255,0.5)', letterSpacing: '2px', textTransform: 'uppercase', fontSize: '12px', marginBottom: '30px' }}>Dipercaya oleh</p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '40px', flexWrap: 'wrap', opacity: 0.7 }}>
          {portfolios.map(p => (
            <div key={p.id} style={{ fontSize: '20px', fontWeight: 'bold', color: 'white' }}>
              {p.clientName}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function TechStack() {
  return (
    <section className="section" id="teknologi" style={{ background: 'rgba(255,255,255,0.02)' }}>
      <div className="container" style={{ textAlign: 'center' }}>
        <div className="section-header">
          <span className="badge">✦ Tech Stack</span>
          <h2 style={{ marginTop: '20px' }}>Teknologi <span className="gradient-text">Mutakhir</span></h2>
        </div>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '30px', flexWrap: 'wrap', marginTop: '40px' }}>
          {['React', 'Node.js', 'Express', 'MySQL', 'Prisma', 'Vite', 'AI LLMs'].map(tech => (
            <div key={tech} style={{ padding: '15px 30px', background: 'rgba(255,255,255,0.05)', borderRadius: '50px', border: '1px solid rgba(255,255,255,0.1)', fontWeight: 'bold' }}>
              {tech}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Process() {
  const steps = [
    { no: '01', title: 'Konsultasi', desc: 'Diskusikan visi bisnis Anda secara gratis.' },
    { no: '02', title: 'Desain', desc: 'Pembuatan purwarupa UI/UX eksklusif.' },
    { no: '03', title: 'Development', desc: 'Proses coding yang cepat dan bersih.' },
    { no: '04', title: 'Launch', desc: 'Aplikasi siap mengudara di internet.' }
  ]
  return (
    <section className="section" id="proses">
      <div className="container">
        <div className="section-header">
          <span className="badge">✦ Alur Kerja</span>
          <h2 style={{ marginTop: '20px' }}>Proses <span className="gradient-text">Pembuatan</span></h2>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: '20px', marginTop: '40px', flexWrap: 'wrap' }}>
          {steps.map(s => (
            <div key={s.no} style={{ flex: 1, minWidth: '200px', background: 'rgba(0,0,0,0.3)', padding: '30px', borderRadius: '16px', border: '1px solid rgba(255,45,66,0.2)', position: 'relative', overflow: 'hidden' }}>
              <div style={{ fontSize: '60px', fontWeight: '900', color: 'rgba(255,255,255,0.05)', position: 'absolute', top: '-10px', right: '10px' }}>{s.no}</div>
              <h3 style={{ fontSize: '20px', marginBottom: '10px', color: '#ff2d42' }}>{s.title}</h3>
              <p style={{ fontSize: '14px', color: 'rgba(255,255,255,0.7)' }}>{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section className="section" id="kontak" style={{ background: 'linear-gradient(180deg, transparent, rgba(255,45,66,0.05))' }}>
      <div className="container" style={{ textAlign: 'center', maxWidth: '600px' }}>
        <h2 style={{ fontSize: '36px', marginBottom: '20px' }}>Siap Memulai <span className="gradient-text">Proyek Anda?</span></h2>
        <p style={{ color: 'rgba(255,255,255,0.7)', marginBottom: '40px' }}>Hubungi tim konsultan kami sekarang untuk mendapatkan estimasi harga gratis dan konsultasi arsitektur sistem.</p>
        <form style={{ display: 'flex', flexDirection: 'column', gap: '15px', background: 'rgba(255,255,255,0.03)', padding: '30px', borderRadius: '20px', border: '1px solid rgba(255,255,255,0.1)' }}>
          <input type="text" placeholder="Nama Lengkap" style={{ padding: '15px', borderRadius: '10px', background: 'rgba(0,0,0,0.5)', border: '1px solid rgba(255,255,255,0.1)', color: 'white' }} />
          <input type="email" placeholder="Email Perusahaan" style={{ padding: '15px', borderRadius: '10px', background: 'rgba(0,0,0,0.5)', border: '1px solid rgba(255,255,255,0.1)', color: 'white' }} />
          <textarea placeholder="Ceritakan ide proyek Anda..." style={{ padding: '15px', borderRadius: '10px', background: 'rgba(0,0,0,0.5)', border: '1px solid rgba(255,255,255,0.1)', color: 'white', height: '120px', resize: 'vertical' }}></textarea>
          <button type="button" className="btn-primary" style={{ padding: '15px', fontSize: '16px', marginTop: '10px' }} onClick={() => alert('Pesan Anda telah dikirim ke tim Alveza Digital!')}>Kirim Pesan 🚀</button>
        </form>
      </div>
    </section>
  )
}

import ChatWidget from './ChatWidget'

function ProductsTeaser() {
  const [products, setProducts] = useState([])
  const navigate = useNavigate()
  
  useEffect(() => {
    axios.get('http://localhost:3000/api/products')
      .then(res => {
        const filtered = res.data.filter(p => p.category !== 'Template').slice(0, 3)
        setProducts(filtered)
      })
      .catch(err => console.error(err))
  }, [])

  if (products.length === 0) return null

  return (
    <section className="section" id="produk-teaser">
      <div className="container">
        <div className="section-header">
          <span className="badge">✦ Sneak Peek</span>
          <h2 style={{ marginTop: '20px' }}>Produk <span className="gradient-text">Unggulan</span></h2>
        </div>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '40px', flexWrap: 'wrap', marginTop: '40px' }}>
          {products.map((p) => (
            <div key={p.id} style={{ background: 'rgba(255,255,255,0.02)', borderRadius: '24px', border: '1px solid rgba(255,255,255,0.1)', overflow: 'hidden', cursor: 'pointer', transition: 'transform 0.3s', width: '100%', maxWidth: '380px' }} className="service-card" onClick={() => navigate('/produk/' + p.id)}>
              <div style={{ width: '100%', height: '220px', background: p.image ? `url(${p.image}) center/cover` : 'linear-gradient(45deg, #0f172a, #1e293b)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {!p.image && <span style={{ fontSize: '60px' }}>📦</span>}
              </div>
              <div style={{ padding: '30px' }}>
                <span className="provider-tag" style={{ display: 'inline-block', marginBottom: '15px', background: 'rgba(255,45,66,0.1)', color: '#ff2d42' }}>{p.version || p.category}</span>
                <h3 style={{ fontSize: '28px', marginBottom: '15px' }}>{p.name}</h3>
                <p style={{ fontSize: '15px', color: 'rgba(255,255,255,0.7)', marginBottom: '25px', lineHeight: '1.6' }}>{p.description}</p>
                <button className="btn-primary" style={{ width: '100%', padding: '15px', fontSize: '16px' }}>
                  Lihat Detail & Download 🚀
                </button>
              </div>
            </div>
          ))}
        </div>
        <div style={{ textAlign: 'center', marginTop: '50px' }}>
          <button onClick={() => navigate('/produk')} className="btn-secondary" style={{ padding: '15px 40px', fontSize: '18px', border: '1px solid rgba(255,255,255,0.2)' }}>
            Lihat Katalog Lengkap ➔
          </button>
        </div>
      </div>
    </section>
  )
}

function GalleryTeaser() {
  const [templates, setTemplates] = useState([])
  const navigate = useNavigate()
  
  useEffect(() => {
    axios.get('http://localhost:3000/api/products')
      .then(res => {
        const filtered = res.data.filter(p => p.category === 'Template').slice(0, 3)
        setTemplates(filtered)
      })
      .catch(err => console.error(err))
  }, [])

  if (templates.length === 0) return null

  return (
    <section className="section" id="galeri-teaser" style={{ background: 'rgba(0,0,0,0.2)' }}>
      <div className="container">
        <div className="section-header">
          <span className="badge">✦ Galeri UI/UX</span>
          <h2 style={{ marginTop: '20px' }}>Pilih <span className="gradient-text">Gaya Aplikasi Anda</span></h2>
        </div>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px', marginTop: '40px' }}>
          {templates.map((t, i) => (
            <div key={t.id} style={{ background: 'rgba(255,255,255,0.03)', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.1)', overflow: 'hidden', transition: 'transform 0.3s' }} className="service-card">
              <div style={{ width: '100%', height: '220px', background: t.image ? `url(${t.image}) center/cover` : 'linear-gradient(45deg, #1a1a2e, #16213e)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {!t.image && <span style={{ color: 'rgba(255,255,255,0.3)', fontSize: '14px' }}>No Image Provided</span>}
              </div>
              <div style={{ padding: '24px' }}>
                <h3 style={{ fontSize: '20px', marginBottom: '8px' }}>Pilihan #{i + 1}: {t.name}</h3>
                <p style={{ fontSize: '14px', color: 'rgba(255,255,255,0.6)', marginBottom: '20px', lineHeight: '1.6' }}>{t.description}</p>
              </div>
            </div>
          ))}
        </div>
        <div style={{ textAlign: 'center', marginTop: '50px' }}>
          <button onClick={() => navigate('/galeri')} className="btn-secondary" style={{ padding: '15px 40px', fontSize: '18px', border: '1px solid rgba(255,255,255,0.2)' }}>
            Eksplorasi Galeri UI/UX ➔
          </button>
        </div>
      </div>
    </section>
  )
}

function ProductLandingPage() {
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  
  useEffect(() => {
    window.scrollTo(0, 0);
    axios.get('http://localhost:3000/api/products')
      .then(res => {
        const found = res.data.find(p => p.id.toString() === id)
        setProduct(found)
      })
      .catch(err => console.error(err))
  }, [id])

  if (!product) return <div style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>Memuat Konversi...</div>

  const isSecurity = product.name.toLowerCase().includes('vault');
  
  const painPoints = isSecurity 
    ? { title: "Apakah Data Anda Akan Bocor Besok Pagi?", desc: "Ribuan perusahaan hancur karena 1 hal: Mereka pikir data mereka aman sampai akhirnya diretas oleh kompetitor atau karyawan internal." }
    : { title: "Berapa Banyak Uang yang Hilang Setiap Hari?", desc: "Sistem manual, karyawan tidak terkontrol, dan kebocoran omset diam-diam sedang membunuh bisnis Anda secara perlahan tanpa Anda sadari." };

  const agitation = isSecurity
    ? "Bayangkan kerugian miliaran rupiah, tuntutan hukum dari klien, dan hancurnya reputasi perusahaan Anda yang dibangun belasan tahun hanya karena Anda menunda upgrade sistem keamanan hari ini."
    : "Bulan berganti bulan, kompetitor Anda melesat jauh menggunakan otomatisasi, sementara Anda masih dipusingkan dengan urusan operasional sepele yang membuang waktu dan tenaga Anda 12 jam sehari.";

  return (
    <>
      <Navbar />
      <main style={{ paddingTop: '80px', paddingBottom: '100px', background: '#050508' }}>
        
        {/* 1. HOOK (HERO) */}
        <section style={{ minHeight: '90vh', display: 'flex', alignItems: 'center', position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: product.image ? `url(${product.image}) center/cover` : '#0f172a', opacity: 0.1, zIndex: 0 }}></div>
          <div className="container" style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
            <span className="badge" style={{ marginBottom: '20px', background: 'rgba(255,215,0,0.15)', color: '#FFD700', border: '1px solid rgba(255,215,0,0.3)', letterSpacing: '2px' }}>PREMIUM ENTERPRISE SOLUTION {product.version}</span>
            <h1 style={{ fontSize: 'clamp(40px, 6vw, 65px)', fontWeight: '900', lineHeight: '1.1', marginBottom: '25px', maxWidth: '1000px', textTransform: 'uppercase' }}>
              Hentikan Kerugian Anda. <br/><span style={{ color: '#FFD700' }}>Dominasi Industri Anda.</span>
            </h1>
            <p style={{ fontSize: '20px', color: 'rgba(255,255,255,0.7)', maxWidth: '800px', marginBottom: '40px', lineHeight: '1.8' }}>
              {product.description}
            </p>
            
            <div style={{ width: '100%', maxWidth: '900px', height: '450px', background: product.image ? `url(${product.image}) center/cover` : 'linear-gradient(45deg, #1e293b, #0f172a)', borderRadius: '24px', border: '1px solid rgba(255,255,255,0.1)', boxShadow: '0 30px 80px rgba(0,0,0,0.6)', marginBottom: '40px' }}></div>
            
            <a href="#penawaran" className="btn-primary" style={{ padding: '20px 50px', fontSize: '22px', fontWeight: 'bold', borderRadius: '50px', textDecoration: 'none', background: 'linear-gradient(90deg, #ff2d42, #ff6b2d)', boxShadow: '0 15px 40px rgba(255,45,66,0.4)' }}>
              LIHAT SOLUSINYA SEKARANG 👇
            </a>
          </div>
        </section>

        {/* 2 & 3. PAIN & AGITATION */}
        <section className="section" style={{ background: 'linear-gradient(180deg, #050508, #1a0505)', borderTop: '1px solid rgba(255,45,66,0.1)', borderBottom: '1px solid rgba(255,45,66,0.1)' }}>
          <div className="container" style={{ maxWidth: '800px', textAlign: 'center' }}>
            <h2 style={{ fontSize: '40px', color: '#ff2d42', marginBottom: '20px', fontWeight: '800' }}>{painPoints.title}</h2>
            <p style={{ fontSize: '20px', color: 'rgba(255,255,255,0.9)', lineHeight: '1.8', marginBottom: '30px' }}>{painPoints.desc}</p>
            
            <div style={{ background: 'rgba(255,45,66,0.05)', padding: '40px', borderRadius: '20px', borderLeft: '5px solid #ff2d42', textAlign: 'left' }}>
              <h3 style={{ color: '#ff2d42', marginBottom: '15px' }}>Fakta Mengerikan:</h3>
              <p style={{ fontSize: '18px', color: 'rgba(255,255,255,0.7)', lineHeight: '1.8', margin: 0 }}>
                <i>"{agitation}"</i>
              </p>
            </div>
          </div>
        </section>

        {/* 4 & 5. PROMISE, MECHANISM & BENEFITS */}
        <section className="section" style={{ background: '#050508' }}>
          <div className="container">
            <div className="section-header" style={{ marginBottom: '60px' }}>
              <span className="badge">✦ THE SOLUTION</span>
              <h2 style={{ marginTop: '20px', fontSize: '45px' }}>Perkenalkan: <span className="gradient-text">{product.name}</span></h2>
              <p style={{ fontSize: '18px', color: 'rgba(255,255,255,0.6)', maxWidth: '700px', margin: '20px auto 0' }}>Sistem cerdas yang dirancang khusus untuk memotong semua rantai masalah Anda dan mengembalikan kendali absolut ke tangan Anda.</p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px' }}>
              <div style={{ padding: '40px', background: 'rgba(255,255,255,0.02)', borderRadius: '24px', border: '1px solid rgba(255,255,255,0.05)' }}>
                <h3 style={{ fontSize: '24px', marginBottom: '15px', color: '#00d2ff' }}>⚙️ Mekanisme Unik</h3>
                <p style={{ color: 'rgba(255,255,255,0.6)', lineHeight: '1.8' }}>Menggunakan arsitektur komputasi mutakhir yang tidak dimiliki kompetitor. Sistem kami beroperasi secara independen (Standalone) menjamin stabilitas 99.9% tanpa lag.</p>
              </div>
              <div style={{ padding: '40px', background: 'rgba(255,255,255,0.02)', borderRadius: '24px', border: '1px solid rgba(255,255,255,0.05)' }}>
                <h3 style={{ fontSize: '24px', marginBottom: '15px', color: '#00d2ff' }}>📈 Efisiensi 300%</h3>
                <p style={{ color: 'rgba(255,255,255,0.6)', lineHeight: '1.8' }}>Pangkas biaya operasional dan jam kerja manual Anda. Apa yang sebelumnya memakan waktu 8 jam, kini selesai dalam 15 menit. Biarkan sistem yang bekerja, Anda fokus berekspansi.</p>
              </div>
              <div style={{ padding: '40px', background: 'rgba(255,255,255,0.02)', borderRadius: '24px', border: '1px solid rgba(255,255,255,0.05)' }}>
                <h3 style={{ fontSize: '24px', marginBottom: '15px', color: '#00d2ff' }}>🛡️ Kontrol Absolut</h3>
                <p style={{ color: 'rgba(255,255,255,0.6)', lineHeight: '1.8' }}>Anda adalah dewa di bisnis Anda. Pantau, batasi, dan otorisasi setiap pergerakan dalam hitungan detik dari satu layar dashboard terpusat yang sangat elegan.</p>
              </div>
            </div>
          </div>
        </section>

        {/* 6. PROOF (SOCIAL PROOF) */}
        <section className="section" style={{ background: '#0a0a0f' }}>
          <div className="container" style={{ textAlign: 'center' }}>
            <h2 style={{ fontSize: '32px', marginBottom: '40px' }}>Bergabung Bersama Bisnis Elit Lainnya</h2>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', flexWrap: 'wrap' }}>
              <div style={{ padding: '30px', background: 'rgba(255,255,255,0.05)', borderRadius: '16px', maxWidth: '300px', textAlign: 'left' }}>
                <p style={{ fontStyle: 'italic', color: 'rgba(255,255,255,0.8)', marginBottom: '20px' }}>"Sejak pakai sistem dari Alveza, kebocoran omset kami stop total. Investasi paling menguntungkan tahun ini."</p>
                <h4 style={{ margin: 0, color: '#FFD700' }}>⭐⭐⭐⭐⭐</h4>
                <p style={{ margin: '5px 0 0 0', fontSize: '14px', color: 'rgba(255,255,255,0.5)' }}>- CEO, Retail Group</p>
              </div>
              <div style={{ padding: '30px', background: 'rgba(255,255,255,0.05)', borderRadius: '16px', maxWidth: '300px', textAlign: 'left' }}>
                <p style={{ fontStyle: 'italic', color: 'rgba(255,255,255,0.8)', marginBottom: '20px' }}>"Gila, tampilannya mewah tapi gampang banget dipake sama staf saya. Operasional jadi super rapi!"</p>
                <h4 style={{ margin: 0, color: '#FFD700' }}>⭐⭐⭐⭐⭐</h4>
                <p style={{ margin: '5px 0 0 0', fontSize: '14px', color: 'rgba(255,255,255,0.5)' }}>- Owner, F&B Franchise</p>
              </div>
            </div>
          </div>
        </section>

        {/* 7, 8, 9. OFFER, RISK REVERSAL, ACTION, URGENCY */}
        <section id="penawaran" className="section" style={{ background: '#050508' }}>
          <div className="container" style={{ display: 'flex', justifyContent: 'center' }}>
            <div style={{ background: 'linear-gradient(135deg, rgba(255,215,0,0.1), rgba(0,0,0,0.8))', padding: '60px', borderRadius: '32px', border: '1px solid rgba(255,215,0,0.3)', width: '100%', maxWidth: '800px', textAlign: 'center', boxShadow: '0 20px 50px rgba(0,0,0,0.5)' }}>
              <h2 style={{ fontSize: '40px', fontWeight: '900', marginBottom: '15px' }}>Saatnya Membuat Keputusan.</h2>
              <p style={{ fontSize: '18px', color: 'rgba(255,255,255,0.7)', marginBottom: '40px' }}>Kompetitor Anda tidak akan menunggu Anda siap. Ambil langkah sekarang sebelum terlambat.</p>
              
              <div style={{ background: 'rgba(0,0,0,0.5)', padding: '30px', borderRadius: '20px', marginBottom: '40px', border: '1px dashed rgba(255,255,255,0.2)' }}>
                <h3 style={{ color: '#00d2ff', marginBottom: '10px' }}>🎁 PENAWARAN SPESIAL: TRIAL 7 HARI (ZERO RISK)</h3>
                <p style={{ color: 'rgba(255,255,255,0.6)', margin: 0 }}>
                  Kami sangat yakin {product.name} akan mengubah bisnis Anda. Oleh karena itu, kami memberikan Anda akses penuh selama 7 Hari tanpa komitmen pembayaran di awal. Jika Anda tidak puas, cukup hapus aplikasinya. Tidak ada risiko sama sekali.
                </p>
              </div>

              <div style={{ marginBottom: '30px' }}>
                <span style={{ fontSize: '14px', color: '#ff2d42', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '1px' }}>⚡ KESEMPATAN TERBATAS! Kuota instalasi bulan ini tersisa 3 perusahaan.</span>
              </div>

              <a href={product.link} target="_blank" rel="noopener noreferrer" className="btn-primary" style={{ padding: '25px 50px', fontSize: '24px', fontWeight: 'bold', borderRadius: '50px', textDecoration: 'none', background: '#FFD700', color: '#000', boxShadow: '0 15px 40px rgba(255,215,0,0.3)', display: 'inline-block', width: '100%', maxWidth: '500px' }}>
                DOWNLOAD TRIAL SEKARANG 🚀
              </a>
              
              <div style={{ marginTop: '30px', fontSize: '14px', color: 'rgba(255,255,255,0.4)', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <span>🔒 100% Aman & Terenkripsi</span>
                <span>💬 Dukungan Support Alveza Digital</span>
                <span>*Sistem akan meminta License Key setelah 7 hari operasional.</span>
              </div>
            </div>
          </div>
        </section>

      </main>
      <Footer />
      <ChatWidget />
    </>
  )
}

function ProductsPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return (
    <>
      <Navbar />
      <main style={{ minHeight: '80vh', paddingTop: '100px' }}>
        <Products />
      </main>
      <Footer />
      <ChatWidget />
    </>
  )
}

function GalleryPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return (
    <>
      <Navbar />
      <main style={{ minHeight: '80vh', paddingTop: '100px' }}>
        <TemplateGallery />
      </main>
      <Footer />
      <ChatWidget />
    </>
  )
}

function ServicesPage() {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  return (
    <>
      <Navbar />
      <main style={{ paddingTop: '80px' }}>
        <Services />
        <Process />
      </main>
      <Footer />
      <ChatWidget />
    </>
  )
}

function TechPage() {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  return (
    <>
      <Navbar />
      <main style={{ paddingTop: '80px' }}>
        <Features />
        <TechStack />
      </main>
      <Footer />
      <ChatWidget />
    </>
  )
}

function ContactPage() {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  return (
    <>
      <Navbar />
      <main style={{ paddingTop: '80px' }}>
        <Contact />
      </main>
      <Footer />
      <ChatWidget />
    </>
  )
}

function EntryPopup() {
  const [showPopup, setShowPopup] = useState(false)
  const [featuredProduct, setFeaturedProduct] = useState(null)
  const navigate = useNavigate()

  useEffect(() => {
    // 1. Cek Cooldown di localStorage
    const lastSeen = localStorage.getItem('popupLastSeen');

    // 2. Ambil produk dan pengaturan dari server
    Promise.all([
      axios.get('http://localhost:3000/api/products'),
      axios.get('http://localhost:3000/api/settings')
    ]).then(([productRes, settingRes]) => {
      const cooldownHours = parseInt(settingRes.data.popup_cooldown) || 24;
      
      // Validasi masa tenang (cooldown)
      if (lastSeen) {
        const hoursPassed = (Date.now() - parseInt(lastSeen)) / (1000 * 60 * 60);
        if (hoursPassed < cooldownHours) {
          return; // Masih dalam masa cooldown, batalkan kemunculan
        }
      }

      const delaySeconds = parseInt(settingRes.data.popup_delay) || 1;
      
      const vault = productRes.data.find(p => p.name.toLowerCase().includes('vault'))
      const product = vault || productRes.data.find(p => p.category !== 'Template')
      
      if (product) {
        setFeaturedProduct(product);
        setTimeout(() => {
          setShowPopup(true);
        }, delaySeconds * 1000);
      }
    }).catch(err => console.error(err));
  }, [])

  const handleClose = () => {
    localStorage.setItem('popupLastSeen', Date.now().toString());
    setShowPopup(false);
  }

  const handleAction = () => {
    localStorage.setItem('popupLastSeen', Date.now().toString());
    navigate('/produk/' + featuredProduct.id);
  }

  if (!showPopup || !featuredProduct) return null

  return (
    <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.85)', zIndex: 99999, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px', backdropFilter: 'blur(10px)' }}>
      <div style={{ background: 'linear-gradient(135deg, #1e293b, #0f172a)', borderRadius: '24px', width: '100%', maxWidth: '500px', position: 'relative', border: '1px solid rgba(255,45,66,0.3)', boxShadow: '0 30px 60px rgba(0,0,0,0.8)', overflow: 'hidden', animation: 'zoomIn 0.4s ease-out' }}>
        
        {/* Tombol Tutup (X) */}
        <button onClick={handleClose} style={{ position: 'absolute', top: '15px', right: '15px', background: 'rgba(0,0,0,0.5)', border: 'none', color: 'white', width: '40px', height: '40px', borderRadius: '50%', fontSize: '20px', cursor: 'pointer', zIndex: 10, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          ✖
        </button>

        {/* Gambar Promo */}
        <div 
          onClick={handleAction}
          style={{ width: '100%', height: '300px', background: featuredProduct.image ? `url(${featuredProduct.image}) center/cover` : 'linear-gradient(45deg, #0f172a, #1e293b)', cursor: 'pointer', display: 'flex', alignItems: 'flex-end', padding: '20px', position: 'relative' }}
        >
          <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.9), transparent)' }}></div>
          <div style={{ position: 'relative', zIndex: 1 }}>
            <span style={{ background: '#ff2d42', color: 'white', padding: '4px 10px', borderRadius: '8px', fontSize: '12px', fontWeight: 'bold', marginBottom: '10px', display: 'inline-block' }}>EKSKLUSIF HARI INI 🔥</span>
            <h3 style={{ fontSize: '28px', color: 'white', margin: '0 0 5px 0', lineHeight: '1.2' }}>{featuredProduct.name}</h3>
          </div>
        </div>

        {/* Info & Tombol */}
        <div style={{ padding: '30px', textAlign: 'center' }}>
          <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '15px', marginBottom: '25px', lineHeight: '1.6' }}>
            Jangan biarkan data perusahaan Anda diretas. Amankan sekarang dengan enkripsi tingkat militer.
          </p>
          <button 
            onClick={handleAction} 
            className="btn-primary" 
            style={{ width: '100%', padding: '18px', fontSize: '18px', borderRadius: '50px', background: 'linear-gradient(90deg, #ff2d42, #ff6b2d)' }}
          >
            KLAIM TRIAL 7 HARI 🚀
          </button>
          <button 
            onClick={handleClose} 
            style={{ background: 'transparent', border: 'none', color: 'rgba(255,255,255,0.5)', marginTop: '20px', cursor: 'pointer', fontSize: '14px', textDecoration: 'underline' }}
          >
            Nanti saja, lanjut ke Beranda
          </button>
        </div>
      </div>
    </div>
  )
}

function LandingPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
    // Force body to not scroll when on the homepage, just in case
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = 'unset'; }
  }, []);
  
  return (
    <>
      <Navbar />
      <EntryPopup />
      <main style={{ height: '100vh', overflow: 'hidden' }}>
        <Hero />
      </main>
      <ChatWidget />
    </>
  )
}

// ============================================
// DASHBOARD: API KEY MANAGER
// ============================================
import AiWorkspace from './AiWorkspace'
function Dashboard() {
  const [activeTab, setActiveTab] = useState('keys')
  
  // Tab: Keys
  const [keys, setKeys] = useState([])
  const [loadingKeys, setLoadingKeys] = useState(true)
  const [keyForm, setKeyForm] = useState({ provider: '', name: '', api_key: '', base_url: '' })

  // Tab: Clients
  const [clients, setClients] = useState([])
  const [loadingClients, setLoadingClients] = useState(true)
  const [clientForm, setClientForm] = useState({ name: '', company: '', phone: '', email: '' })
  
  const [editingClientId, setEditingClientId] = useState(null)
  const [editClientForm, setEditClientForm] = useState({ name: '', company: '', phone: '' })
  
  const [projects, setProjects] = useState([])
  const [projectForm, setProjectForm] = useState({ name: '', clientId: '', price: '', status: 'Draft' })

  const [editingProjectId, setEditingProjectId] = useState(null)
  const [editProjectForm, setEditProjectForm] = useState({ name: '', price: '', status: '' })

  // Tab: CMS Web (Products & Portfolios)
  const [products, setProducts] = useState([])
  const [productForm, setProductForm] = useState({ name: '', category: 'Software', version: '', description: '', link: '', image: '' })
  
  const [portfolios, setPortfolios] = useState([])
  const [portfolioForm, setPortfolioForm] = useState({ clientName: '', image: '', link: '' })

  // Tab: Settings
  const [settingsForm, setSettingsForm] = useState({ popup_delay: '1', popup_cooldown: '24' })

  // Tab: Leads & Marketing
  const [leads, setLeads] = useState([])
  const [waSessions, setWaSessions] = useState([])
  const [blastMessage, setBlastMessage] = useState('Halo kak! Kami dari Alveza Digital, ada penawaran spesial nih buat kakak...')
  const [isBlasting, setIsBlasting] = useState(false)

  // Tab: Otak AI (Knowledge Base / RAG)
  const [ragClientId, setRagClientId] = useState('')
  const [ragContent, setRagContent] = useState('')
  const [isSavingRag, setIsSavingRag] = useState(false)

  const fetchKeys = async () => {
    try {
      const res = await axios.get('http://localhost:3000/api/keys')
      setKeys(res.data)
    } catch (error) {
      console.error(error)
    } finally {
      setLoadingKeys(false)
    }
  }

  const fetchClients = async () => {
    try {
      const res = await axios.get('http://localhost:3000/api/clients')
      setClients(res.data)
    } catch (error) {
      console.error(error)
    } finally {
      setLoadingClients(false)
    }
  }

  const fetchProjects = async () => {
    try {
      const res = await axios.get('http://localhost:3000/api/projects')
      setProjects(res.data)
    } catch (error) {
      console.error(error)
    }
  }

  const fetchProducts = async () => {
    try {
      const res = await axios.get('http://localhost:3000/api/products')
      setProducts(res.data)
    } catch (error) {
      console.error(error)
    }
  }

  const fetchPortfolios = async () => {
    try {
      const res = await axios.get('http://localhost:3000/api/portfolios')
      setPortfolios(res.data)
    } catch (error) {
      console.error(error)
    }
  }

  const fetchSettings = async () => {
    try {
      const res = await axios.get('http://localhost:3000/api/settings')
      setSettingsForm({
        popup_delay: res.data.popup_delay || '1',
        popup_cooldown: res.data.popup_cooldown || '24'
      })
    } catch (error) {
      console.error(error)
    }
  }

  const fetchLeads = async () => {
    try {
      const res = await axios.get('http://localhost:3000/api/leads')
      setLeads(res.data)
    } catch (error) {
      console.error(error)
    }
  }

  const fetchWaSessions = async () => {
    try {
      const res = await axios.get('http://localhost:3000/api/wa/sessions')
      setWaSessions(res.data)
    } catch (error) {
      console.error(error)
    }
  }

  const handleCreateSession = async () => {
    try {
      await axios.post('http://localhost:3000/api/wa/session')
      fetchWaSessions()
    } catch (error) {
      alert('Gagal menambah mesin WA')
    }
  }

  const handleDeleteSession = async (id) => {
    if(!window.confirm('Yakin ingin menghapus mesin tumbal ini?')) return
    try {
      await axios.delete(`http://localhost:3000/api/wa/session/${id}`)
      fetchWaSessions()
    } catch (error) {
      alert('Gagal menghapus mesin WA')
    }
  }

  useEffect(() => {
    fetchKeys()
    fetchClients()
    fetchProjects()
    fetchProducts()
    fetchPortfolios()
    fetchSettings()
    fetchLeads()
  }, [])

  // Fetch KB when ragClientId changes
  useEffect(() => {
    if (!ragClientId) {
      setRagContent('')
      return
    }
    const fetchKb = async () => {
      try {
        const res = await axios.get(`http://localhost:3000/api/knowledge/client/${ragClientId}`)
        if (res.data && res.data.length > 0) {
          setRagContent(res.data[0].content)
        } else {
          setRagContent('')
        }
      } catch (error) {
        console.error(error)
      }
    }
    fetchKb()
  }, [ragClientId])

  const handleSaveRag = async () => {
    if (!ragClientId) return
    setIsSavingRag(true)
    try {
      await axios.post('http://localhost:3000/api/knowledge', {
        clientId: ragClientId,
        content: ragContent
      })
      alert('Knowledge Base berhasil disimpan! Otak AI sekarang sudah di-update. 🧠')
    } catch (error) {
      alert('Gagal menyimpan knowledge base!')
    } finally {
      setIsSavingRag(false)
    }
  }

  useEffect(() => {
    if (activeTab === 'leads') {
      fetchWaSessions()
      const interval = setInterval(fetchWaSessions, 3000)
      return () => clearInterval(interval)
    }
  }, [activeTab])

  const handleProductSubmit = async (e) => {
    e.preventDefault()
    try {
      await axios.post('http://localhost:3000/api/products', productForm)
      setProductForm({ name: '', category: 'Software', version: '', description: '', link: '', image: '' })
      fetchProducts()
    } catch (error) {
      alert('Gagal menambahkan produk!')
    }
  }

  const handlePortfolioSubmit = async (e) => {
    e.preventDefault()
    try {
      await axios.post('http://localhost:3000/api/portfolios', portfolioForm)
      setPortfolioForm({ clientName: '', image: '', link: '' })
      fetchPortfolios()
    } catch (error) {
      alert('Gagal menambahkan portofolio!')
    }
  }

  const handleDeleteProduct = async (id) => {
    if(window.confirm('Hapus produk ini?')) {
      try {
        await axios.delete(`http://localhost:3000/api/products/${id}`)
        fetchProducts()
      } catch (error) {
        console.error(error)
      }
    }
  }

  const handleSettingsSubmit = async (e) => {
    e.preventDefault()
    try {
      await axios.post('http://localhost:3000/api/settings', settingsForm)
      alert('Pengaturan berhasil disimpan! 💾')
      fetchSettings()
    } catch (error) {
      alert('Gagal menyimpan pengaturan!')
    }
  }

  const handleDeletePortfolio = async (id) => {
    if(window.confirm('Hapus portofolio ini?')) {
      try {
        await axios.delete(`http://localhost:3000/api/portfolios/${id}`)
        fetchPortfolios()
      } catch (error) {
        console.error(error)
      }
    }
  }

  const handleKeySubmit = async (e) => {
    e.preventDefault()
    try {
      await axios.post('http://localhost:3000/api/keys', keyForm)
      setKeyForm({ provider: '', name: '', api_key: '', base_url: '' })
      fetchKeys()
    } catch (error) {
      alert('Gagal menambahkan kunci!')
    }
  }

  const handleClientSubmit = async (e) => {
    e.preventDefault()
    try {
      await axios.post('http://localhost:3000/api/clients', clientForm)
      setClientForm({ name: '', company: '', phone: '', email: '' })
      fetchClients()
    } catch (error) {
      alert('Gagal menambahkan klien!')
    }
  }

  const handleProjectSubmit = async (e) => {
    e.preventDefault()
    try {
      await axios.post('http://localhost:3000/api/projects', projectForm)
      setProjectForm({ name: '', clientId: '', price: '', status: 'Draft' })
      fetchProjects()
      fetchClients() // refresh projects in client list
    } catch (error) {
      alert('Gagal menambahkan proyek!')
    }
  }

  const handleDeleteKey = async (id) => {
    if(window.confirm('Yakin ingin menghapus kunci ini?')) {
      try {
        await axios.delete(`http://localhost:3000/api/keys/${id}`)
        fetchKeys()
      } catch (error) {
        console.error(error)
      }
    }
  }

  const handleDeleteClient = async (id) => {
    if(window.confirm('Yakin ingin menghapus klien ini beserta seluruh proyeknya?')) {
      try {
        await axios.delete(`http://localhost:3000/api/clients/${id}`)
        fetchClients()
        fetchProjects()
      } catch (error) {
        console.error(error)
      }
    }
  }

  const handleDeleteProject = async (id) => {
    if(window.confirm('Yakin ingin menghapus proyek ini?')) {
      try {
        await axios.delete(`http://localhost:3000/api/projects/${id}`)
        fetchProjects()
        fetchClients()
      } catch (error) {
        console.error(error)
      }
    }
  }

  const handleSaveEditClient = async (id) => {
    try {
      await axios.put(`http://localhost:3000/api/clients/${id}`, editClientForm)
      setEditingClientId(null)
      fetchClients()
    } catch (error) {
      alert('Gagal mengedit klien!')
    }
  }

  const handleSaveEditProject = async (id) => {
    try {
      await axios.put(`http://localhost:3000/api/projects/${id}`, editProjectForm)
      setEditingProjectId(null)
      fetchProjects()
      fetchClients()
    } catch (error) {
      alert('Gagal mengedit proyek!')
    }
  }

  // INVISIBLE SECURITY LOGIC
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  
  useEffect(() => {
    if (isAuthenticated) return
    let buffer = ''
    const handleKeyDown = (e) => {
      buffer += e.key
      if (buffer.length > 4) buffer = buffer.slice(-4)
      if (buffer === '2026') {
        setIsAuthenticated(true)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isAuthenticated])

  if (!isAuthenticated) {
    return (
      <div style={{ height: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', background: '#0a0a0f', color: 'white', textAlign: 'center', padding: '20px' }}>
        <h1 style={{ fontSize: '100px', margin: '0', color: 'rgba(255,45,66,0.8)' }}>404</h1>
        <h2 style={{ fontSize: '24px', marginBottom: '20px' }}>Halaman Tidak Ditemukan</h2>
        <p style={{ color: 'rgba(255,255,255,0.5)', maxWidth: '400px', marginBottom: '30px' }}>
          Maaf, halaman yang Anda cari mungkin telah dipindahkan atau tidak pernah ada.
        </p>
        <button 
          onClick={() => window.location.href = '/'} 
          className="btn-primary"
          style={{ padding: '12px 24px', textDecoration: 'none' }}
        >
          ⬅️ Kembali ke Beranda
        </button>
      </div>
    )
  }

  return (
    <>
      <Navbar isDashboard={true} />
      <div className="dashboard-layout">
        <div className="dashboard-sidebar">
          <div className="sidebar-menu">
            <div className={`menu-item ${activeTab === 'keys' ? 'active' : ''}`} onClick={() => setActiveTab('keys')}>🔑 API Key Rotator</div>
            <div className={`menu-item ${activeTab === 'crm' ? 'active' : ''}`} onClick={() => setActiveTab('crm')}>👥 Klien & Proyek</div>
            <div className={`menu-item ${activeTab === 'cms' ? 'active' : ''}`} onClick={() => setActiveTab('cms')}>📦 CMS Web</div>
            <div className={`menu-item ${activeTab === 'leads' ? 'active' : ''}`} onClick={() => setActiveTab('leads')}>🎯 Leads & Marketing</div>
            <div className={`menu-item ${activeTab === 'brain' ? 'active' : ''}`} onClick={() => setActiveTab('brain')}>🧠 Otak AI (RAG)</div>
            <div className={`menu-item ${activeTab === 'settings' ? 'active' : ''}`} onClick={() => setActiveTab('settings')}>⚙️ Pengaturan</div>
          </div>
        </div>
        
        <div className="dashboard-content">
          {activeTab === 'keys' ? (
            <>
              <div className="dash-header">
                <h2>Pusat API Key (Omni-Gateway)</h2>
                <p>Sistem cerdas manajemen API Key anti-limit untuk seluruh produk Alveza.</p>
              </div>

              <div className="dash-grid">
                {/* Form Tambah Key */}
                <div className="dash-card form-card">
                  <h3>Tambah Kunci Baru</h3>
                  <form onSubmit={handleKeySubmit} className="key-form">
                    <input required placeholder="Provider (cth: OpenAI, Gemini)" value={keyForm.provider} onChange={e => setKeyForm({...keyForm, provider: e.target.value})} />
                    <input required placeholder="Nama Visual (cth: Akun Utama)" value={keyForm.name} onChange={e => setKeyForm({...keyForm, name: e.target.value})} />
                    <input required placeholder="API Key" type="password" value={keyForm.api_key} onChange={e => setKeyForm({...keyForm, api_key: e.target.value})} />
                    <input required placeholder="Base URL (cth: https://api.openai.com/v1)" value={keyForm.base_url} onChange={e => setKeyForm({...keyForm, base_url: e.target.value})} />
                    <button type="submit" className="btn-primary" style={{ width: '100%', padding: '12px', marginTop: '10px' }}>Simpan Kunci 💾</button>
                  </form>
                </div>

                {/* Tabel Daftar Key */}
                <div className="dash-card list-card">
                  <h3>Daftar Kunci Tersedia</h3>
                  {loadingKeys ? <p>Memuat data...</p> : (
                    <div className="key-list">
                      {keys.length === 0 ? <p className="empty-state">Belum ada kunci. Tambahkan satu!</p> : null}
                      {keys.map(k => (
                        <div className="key-item" key={k.id}>
                          <div className="key-info">
                            <div className="key-title">
                              <strong>{k.name}</strong> <span className="provider-tag">{k.provider}</span>
                            </div>
                            <div className="key-meta">Digunakan: {k.used_count} kali</div>
                          </div>
                          <div className="key-actions">
                            <span className={`status-badge status-${k.status.toLowerCase()}`}>{k.status}</span>
                            <button onClick={() => handleDeleteKey(k.id)} className="btn-danger">🗑️</button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </>
          ) : activeTab === 'crm' ? (
            <>
              <div className="dash-header">
                <h2>Manajemen Klien & Proyek</h2>
                <p>Kelola data klien, kontak, dan status pengerjaan proyek (CRM).</p>
              </div>

              <div className="dash-grid">
                {/* Form Klien */}
                <div className="dash-card form-card">
                  <h3>+ Klien Baru</h3>
                  <form onSubmit={handleClientSubmit} className="key-form" style={{ marginBottom: '24px' }}>
                    <input required placeholder="Nama Klien" value={clientForm.name} onChange={e => setClientForm({...clientForm, name: e.target.value})} />
                    <input placeholder="Perusahaan/Toko" value={clientForm.company} onChange={e => setClientForm({...clientForm, company: e.target.value})} />
                    <input placeholder="Nomor WA" value={clientForm.phone} onChange={e => setClientForm({...clientForm, phone: e.target.value})} />
                    <button type="submit" className="btn-primary" style={{ width: '100%', padding: '12px', marginTop: '10px' }}>Simpan Klien 👤</button>
                  </form>

                  <h3>+ Proyek Baru</h3>
                  <form onSubmit={handleProjectSubmit} className="key-form">
                    <select required value={projectForm.clientId} onChange={e => setProjectForm({...projectForm, clientId: e.target.value})} className="model-select">
                      <option value="">-- Pilih Klien --</option>
                      {clients.map(c => <option key={c.id} value={c.id}>{c.name} ({c.company})</option>)}
                    </select>
                    <input required placeholder="Nama Proyek (cth: Landing Page)" value={projectForm.name} onChange={e => setProjectForm({...projectForm, name: e.target.value})} />
                    <input required type="number" placeholder="Nilai Proyek (Rp)" value={projectForm.price} onChange={e => setProjectForm({...projectForm, price: e.target.value})} />
                    <button type="submit" className="btn-primary" style={{ width: '100%', padding: '12px', marginTop: '10px' }}>Simpan Proyek 📂</button>
                  </form>
                </div>

                {/* List Data CRM */}
                <div className="dash-card list-card">
                  <h3>Database Klien</h3>
                  {loadingClients ? <p>Memuat...</p> : (
                    <div className="key-list">
                      {clients.length === 0 ? <p className="empty-state">Belum ada data klien.</p> : null}
                      {clients.map(c => (
                        <div className="key-item" key={c.id} style={{ display: 'block' }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                            {editingClientId === c.id ? (
                              <div style={{ display: 'flex', gap: '8px', flex: 1 }}>
                                <input value={editClientForm.name} onChange={e => setEditClientForm({...editClientForm, name: e.target.value})} style={{ padding: '4px', fontSize: '12px' }} />
                                <input value={editClientForm.company} onChange={e => setEditClientForm({...editClientForm, company: e.target.value})} style={{ padding: '4px', fontSize: '12px' }} />
                                <input value={editClientForm.phone} onChange={e => setEditClientForm({...editClientForm, phone: e.target.value})} style={{ padding: '4px', fontSize: '12px', width: '100px' }} />
                                <button onClick={() => handleSaveEditClient(c.id)} className="btn-primary" style={{ padding: '4px 8px', fontSize: '12px' }}>Simpan</button>
                                <button onClick={() => setEditingClientId(null)} className="btn-secondary" style={{ padding: '4px 8px', fontSize: '12px' }}>Batal</button>
                              </div>
                            ) : (
                              <>
                                <div>
                                  <strong>{c.name} <span className="provider-tag">{c.company}</span></strong>
                                  <span style={{ fontSize: '12px', color: '#ff2d42', marginLeft: '10px' }}>{c.phone}</span>
                                </div>
                                <div>
                                  <button onClick={() => { setEditingClientId(c.id); setEditClientForm({ name: c.name, company: c.company || '', phone: c.phone || '' }) }} className="btn-secondary" style={{ padding: '4px 8px', fontSize: '12px', marginRight: '6px' }}>Edit ✏️</button>
                                  <button onClick={() => handleDeleteClient(c.id)} className="btn-danger" style={{ padding: '4px 8px', fontSize: '12px' }}>Hapus Klien 🗑️</button>
                                </div>
                              </>
                            )}
                          </div>
                          
                          {/* Proyek Klien */}
                          <div style={{ paddingLeft: '12px', borderLeft: '2px solid rgba(255,45,66,0.3)' }}>
                            {c.projects && c.projects.length > 0 ? c.projects.map(p => (
                              <div key={p.id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', margin: '6px 0', padding: '6px', background: 'rgba(255,255,255,0.03)', borderRadius: '6px' }}>
                                {editingProjectId === p.id ? (
                                  <div style={{ display: 'flex', gap: '8px', flex: 1 }}>
                                    <input value={editProjectForm.name} onChange={e => setEditProjectForm({...editProjectForm, name: e.target.value})} style={{ padding: '2px 4px', fontSize: '11px', flex: 1 }} />
                                    <input type="number" value={editProjectForm.price} onChange={e => setEditProjectForm({...editProjectForm, price: e.target.value})} style={{ padding: '2px 4px', fontSize: '11px', width: '80px' }} />
                                    <select value={editProjectForm.status} onChange={e => setEditProjectForm({...editProjectForm, status: e.target.value})} style={{ padding: '2px', fontSize: '11px' }}>
                                      <option value="Draft">Draft</option>
                                      <option value="Progress">Progress</option>
                                      <option value="Done">Done</option>
                                    </select>
                                    <button onClick={() => handleSaveEditProject(p.id)} className="btn-primary" style={{ padding: '2px 6px', fontSize: '10px' }}>💾</button>
                                    <button onClick={() => setEditingProjectId(null)} className="btn-secondary" style={{ padding: '2px 6px', fontSize: '10px' }}>❌</button>
                                  </div>
                                ) : (
                                  <>
                                    <span>{p.name}</span>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                      <span style={{ color: '#30f28f' }}>Rp {p.price.toLocaleString('id-ID')}</span>
                                      <span className="status-badge status-alive" style={{ padding: '2px 6px', fontSize: '10px' }}>{p.status}</span>
                                      <button onClick={() => { setEditingProjectId(p.id); setEditProjectForm({ name: p.name, price: p.price, status: p.status }) }} className="btn-secondary" style={{ padding: '2px 6px', fontSize: '10px', background: 'transparent', border: '1px solid rgba(255,255,255,0.2)' }}>✏️</button>
                                      <button onClick={() => handleDeleteProject(p.id)} className="btn-danger" style={{ padding: '2px 6px', fontSize: '10px', background: 'transparent', border: '1px solid rgba(255,45,66,0.5)' }}>🗑️</button>
                                    </div>
                                  </>
                                )}
                              </div>
                            )) : <span style={{ fontSize: '12px', color: '#745a5f' }}>Belum ada proyek</span>}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </>
          ) : activeTab === 'cms' ? (
            <>
              <div className="dash-header">
                <h2>Manajemen Produk & Portofolio (CMS)</h2>
                <p>Kelola produk digital yang dijual dan logo klien (Portofolio) di halaman depan.</p>
              </div>

              <div className="dash-grid">
                {/* Produk Digital */}
                <div className="dash-card form-card">
                  <h3>Tambah Produk Digital</h3>
                  <form onSubmit={handleProductSubmit} className="key-form" style={{ marginBottom: '24px' }}>
                    <input required placeholder="Nama Produk" value={productForm.name} onChange={e => setProductForm({...productForm, name: e.target.value})} />
                    <select required value={productForm.category} onChange={e => setProductForm({...productForm, category: e.target.value})} style={{ width: '100%', padding: '12px', borderRadius: '8px', background: 'rgba(0,0,0,0.5)', color: 'white', border: '1px solid rgba(255,255,255,0.1)', marginBottom: '10px' }}>
                      <option value="Software">Software</option>
                      <option value="E-Book">E-Book</option>
                      <option value="Template">Template</option>
                      <option value="E-Course">E-Course</option>
                    </select>
                    <input placeholder="Versi (opsional, cth: v1.0.0)" value={productForm.version} onChange={e => setProductForm({...productForm, version: e.target.value})} />
                    <textarea required placeholder="Deskripsi Singkat" value={productForm.description} onChange={e => setProductForm({...productForm, description: e.target.value})} style={{ width: '100%', padding: '12px', borderRadius: '8px', background: 'rgba(0,0,0,0.5)', color: 'white', border: '1px solid rgba(255,255,255,0.1)', marginBottom: '10px', height: '80px', resize: 'vertical' }}></textarea>
                    <input placeholder="URL Gambar Thumbnail (Kosongkan jika tidak ada)" value={productForm.image} onChange={e => setProductForm({...productForm, image: e.target.value})} />
                    <input required placeholder="Link Download/Akses (cth: Google Drive)" value={productForm.link} onChange={e => setProductForm({...productForm, link: e.target.value})} />
                    <button type="submit" className="btn-primary" style={{ width: '100%', padding: '12px', marginTop: '10px' }}>Simpan Produk 📦</button>
                  </form>

                  <h3>Daftar Produk Depan</h3>
                  <div className="key-list">
                    {products.length === 0 ? <p className="empty-state">Belum ada produk.</p> : null}
                    {products.map(p => (
                      <div className="key-item" key={p.id}>
                        <div className="key-info">
                          <div className="key-title">
                            <strong>{p.name}</strong> <span className="provider-tag">{p.category}</span>
                          </div>
                          <div className="key-meta">{p.version}</div>
                        </div>
                        <div className="key-actions">
                          <button onClick={() => handleDeleteProduct(p.id)} className="btn-danger">🗑️</button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Portofolio / Klien Kami */}
                <div className="dash-card form-card">
                  <h3>Tambah Portofolio Klien</h3>
                  <form onSubmit={handlePortfolioSubmit} className="key-form" style={{ marginBottom: '24px' }}>
                    <input required placeholder="Nama Klien (Perusahaan)" value={portfolioForm.clientName} onChange={e => setPortfolioForm({...portfolioForm, clientName: e.target.value})} />
                    <input placeholder="URL Logo / Foto Klien (opsional)" value={portfolioForm.image} onChange={e => setPortfolioForm({...portfolioForm, image: e.target.value})} />
                    <input placeholder="Link Website Klien (opsional)" value={portfolioForm.link} onChange={e => setPortfolioForm({...portfolioForm, link: e.target.value})} />
                    <button type="submit" className="btn-primary" style={{ width: '100%', padding: '12px', marginTop: '10px' }}>Simpan Portofolio 🌟</button>
                  </form>

                  <h3>Daftar Portofolio Depan</h3>
                  <div className="key-list">
                    {portfolios.length === 0 ? <p className="empty-state">Belum ada portofolio.</p> : null}
                    {portfolios.map(p => (
                      <div className="key-item" key={p.id}>
                        <div className="key-info">
                          <div className="key-title">
                            <strong>{p.clientName}</strong>
                          </div>
                        </div>
                        <div className="key-actions">
                          <button onClick={() => handleDeletePortfolio(p.id)} className="btn-danger">🗑️</button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </>
          ) : activeTab === 'settings' ? (
            <>
              <div className="dash-header">
                <h2>Pengaturan Sistem</h2>
                <p>Konfigurasi profil admin dan pengaturan aplikasi.</p>
              </div>
              <div className="dash-grid">
                <div className="dash-card form-card">
                  <h3>Profil Admin</h3>
                  <form className="key-form" style={{ marginBottom: '24px' }}>
                    <input type="text" value="Super Admin" readOnly style={{ padding: '12px', borderRadius: '8px', background: 'rgba(255,255,255,0.05)', color: '#888', border: '1px solid rgba(255,255,255,0.1)' }} />
                    <input type="email" value="admin@alvezadigital.com" readOnly style={{ padding: '12px', borderRadius: '8px', background: 'rgba(255,255,255,0.05)', color: '#888', border: '1px solid rgba(255,255,255,0.1)' }} />
                  </form>

                  <h3>Konfigurasi Popup Iklan Beranda</h3>
                  <form className="key-form" onSubmit={handleSettingsSubmit} style={{ marginBottom: '24px' }}>
                    <label style={{ color: 'rgba(255,255,255,0.7)', fontSize: '14px', marginBottom: '4px', display: 'block' }}>Jeda Kemunculan Awal (Detik):</label>
                    <input type="number" required placeholder="Contoh: 3" value={settingsForm.popup_delay} onChange={e => setSettingsForm({...settingsForm, popup_delay: e.target.value})} style={{ padding: '12px', borderRadius: '8px', background: 'rgba(0,0,0,0.5)', color: 'white', border: '1px solid rgba(255,255,255,0.1)', marginBottom: '12px' }} />
                    
                    <label style={{ color: 'rgba(255,255,255,0.7)', fontSize: '14px', marginBottom: '4px', display: 'block' }}>Masa Tenang / Cooldown (Jam):</label>
                    <input type="number" required placeholder="Contoh: 24" value={settingsForm.popup_cooldown} onChange={e => setSettingsForm({...settingsForm, popup_cooldown: e.target.value})} style={{ padding: '12px', borderRadius: '8px', background: 'rgba(0,0,0,0.5)', color: 'white', border: '1px solid rgba(255,255,255,0.1)', marginBottom: '12px' }} />
                    
                    <button type="submit" className="btn-primary" style={{ padding: '12px', marginTop: '10px' }}>Simpan Konfigurasi Popup 💾</button>
                  </form>

                  <h3>Keamanan Akun</h3>
                  <form className="key-form" onSubmit={(e) => { e.preventDefault(); alert('Fitur ubah password akan tersedia setelah rilis publik.'); }}>
                    <input type="password" placeholder="Password Lama" required style={{ padding: '12px', borderRadius: '8px', background: 'rgba(0,0,0,0.5)', color: 'white', border: '1px solid rgba(255,255,255,0.1)' }} />
                    <input type="password" placeholder="Password Baru" required style={{ padding: '12px', borderRadius: '8px', background: 'rgba(0,0,0,0.5)', color: 'white', border: '1px solid rgba(255,255,255,0.1)' }} />
                    <input type="password" placeholder="Konfirmasi Password Baru" required style={{ padding: '12px', borderRadius: '8px', background: 'rgba(0,0,0,0.5)', color: 'white', border: '1px solid rgba(255,255,255,0.1)' }} />
                    <button type="submit" className="btn-primary" style={{ padding: '12px', marginTop: '10px' }}>Ubah Password 🔒</button>
                  </form>
                </div>
              </div>
            </>
          ) : activeTab === 'brain' ? (
            <>
              <div className="dash-header">
                <h2>🧠 Otak AI (Knowledge Base / RAG)</h2>
                <p>Kelola pengetahuan yang dimiliki AI untuk menjawab pertanyaan pengunjung di Beranda (Tanya AI) dan Ruang AI.</p>
              </div>
              <div className="dash-grid" style={{ gridTemplateColumns: '1fr' }}>
                <div className="dash-card form-card" style={{ border: '1px solid rgba(0,200,255,0.3)', background: 'linear-gradient(135deg, rgba(0,200,255,0.05), rgba(0,0,0,0.8))' }}>
                  <h3 style={{ color: '#00c8ff' }}>📚 Suntik Pengetahuan AI</h3>
                  <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '14px', marginBottom: '20px' }}>
                    Pilih klien/bisnis, lalu tulis semua informasi yang ingin AI ketahui (produk, harga, SOP, FAQ, dll). 
                    Informasi ini akan otomatis digunakan oleh widget "Tanya AI" di Beranda.
                  </p>
                  
                  <label style={{ color: 'rgba(255,255,255,0.7)', fontSize: '14px', marginBottom: '8px', display: 'block' }}>Pilih Klien / Bisnis:</label>
                  <select 
                    value={ragClientId} 
                    onChange={(e) => setRagClientId(e.target.value)}
                    style={{ width: '100%', padding: '12px', borderRadius: '8px', background: 'rgba(0,0,0,0.5)', color: 'white', border: '1px solid rgba(255,255,255,0.2)', marginBottom: '20px' }}
                  >
                    <option value="">-- Pilih Klien/Bisnis --</option>
                    {clients.map(c => <option key={c.id} value={c.id}>{c.name} ({c.company})</option>)}
                  </select>
                  
                  {ragClientId && (
                    <>
                      <label style={{ color: 'rgba(255,255,255,0.7)', fontSize: '14px', marginBottom: '8px', display: 'block' }}>Isi Knowledge Base (Tulis semua yang perlu AI ketahui):</label>
                      <textarea 
                        value={ragContent}
                        onChange={(e) => setRagContent(e.target.value)}
                        rows="12"
                        placeholder={'Contoh:\nAlveza Digital adalah Software House Premium Indonesia.\nLayanan: Web mulai Rp 3 Juta, App Mobile mulai Rp 10 Juta.\nWhatsApp CS: 08123456789\nAlamat: Jakarta Selatan\nJam Operasional: Senin-Jumat 09.00-17.00\nPromo: Diskon 20% untuk klien baru!'}
                        style={{ width: '100%', padding: '15px', borderRadius: '8px', background: 'rgba(0,0,0,0.5)', color: 'white', border: '1px solid rgba(0,200,255,0.3)', marginBottom: '15px', lineHeight: '1.6', fontSize: '14px' }}
                      />
                      <button 
                        onClick={handleSaveRag}
                        disabled={isSavingRag}
                        className="btn-primary" 
                        style={{ width: '100%', padding: '15px', fontSize: '16px', background: 'linear-gradient(90deg, #00c8ff, #0088ff)' }}
                      >
                        {isSavingRag ? 'Menyimpan...' : 'Simpan ke Otak AI 🧠'}
                      </button>
                    </>
                  )}
                </div>

                <div className="dash-card" style={{ border: '1px solid rgba(255,255,255,0.1)' }}>
                  <h3>💡 Tips Menulis Knowledge Base yang Efektif</h3>
                  <ul style={{ color: 'rgba(255,255,255,0.7)', lineHeight: '2', paddingLeft: '20px', fontSize: '14px' }}>
                    <li><strong>Tulis FAQ:</strong> Pertanyaan & jawaban yang sering ditanyakan pelanggan.</li>
                    <li><strong>Daftar Harga:</strong> Nama produk/layanan beserta harganya.</li>
                    <li><strong>Kontak:</strong> Nomor WA, email, alamat lengkap, jam operasional.</li>
                    <li><strong>Promo Aktif:</strong> Diskon, paket bundling, atau penawaran terbatas.</li>
                    <li><strong>SOP:</strong> Prosedur pemesanan, cara bayar, estimasi pengerjaan.</li>
                    <li><strong>Keunggulan:</strong> Mengapa harus memilih Alveza dibanding kompetitor.</li>
                  </ul>
                </div>
              </div>
            </>
          ) : activeTab === 'leads' ? (
            <>
              <div className="dash-header">
                <h2>Leads & Marketing 🎯</h2>
                <p>Database kontak pelanggan yang berhasil dijaring oleh AI Workspace.</p>
              </div>
              <div className="dash-grid" style={{ gridTemplateColumns: '1fr' }}>
                {/* 🔴 GHOST BLASTER WA PANEL MULTI-SESSION */}
                <div className="dash-card form-card" style={{ border: '1px solid rgba(255,45,66,0.5)', background: 'linear-gradient(135deg, rgba(255,45,66,0.1), rgba(0,0,0,0.8))' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <h3 style={{ color: '#ff2d42', margin: 0 }}>💀 "Ghost Blaster" (Multi-Session Load Balancer)</h3>
                    <button onClick={handleCreateSession} className="btn-primary" style={{ padding: '8px 16px', background: 'linear-gradient(90deg, #ff2d42, #ff6b2d)' }}>
                      ➕ Tambah Mesin Tumbal
                    </button>
                  </div>
                  <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '14px', margin: '15px 0' }}>Mesin akan berotasi (Round-Robin) ke semua nomor aktif saat mem-blast pesan agar Anti-Banned.</p>
                  
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '20px', marginBottom: '20px' }}>
                    {waSessions.map((session) => (
                      <div key={session.id} style={{ padding: '15px', background: 'rgba(0,0,0,0.5)', borderRadius: '12px', border: session.isConnected ? '1px solid rgba(0,255,0,0.3)' : '1px solid rgba(255,255,255,0.1)', position: 'relative' }}>
                        <button onClick={() => handleDeleteSession(session.id)} style={{ position: 'absolute', top: '10px', right: '10px', background: 'red', border: 'none', color: 'white', borderRadius: '5px', padding: '5px 10px', cursor: 'pointer' }}>X</button>
                        <h4 style={{ margin: '0 0 10px 0', color: 'white' }}>📱 {session.name}</h4>
                        
                        {!session.isConnected ? (
                          <div style={{ textAlign: 'center' }}>
                            <span style={{ display: 'inline-block', marginBottom: '10px', padding: '4px 8px', background: 'rgba(255,255,0,0.2)', color: 'yellow', borderRadius: '4px', fontSize: '11px', fontWeight: 'bold' }}>🟡 MENUNGGU SCAN</span>
                            {session.qr ? (
                              <img src={session.qr} alt="WA QR Code" style={{ width: '100%', maxWidth: '200px', height: 'auto', borderRadius: '8px', border: '3px solid white', margin: '0 auto', display: 'block' }} />
                            ) : (
                              <div style={{ width: '100%', height: '200px', background: '#333', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '8px' }}>
                                Loading QR...
                              </div>
                            )}
                          </div>
                        ) : (
                          <div style={{ textAlign: 'center', padding: '30px 0' }}>
                            <div style={{ width: '15px', height: '15px', borderRadius: '50%', background: '#00ff00', boxShadow: '0 0 10px #00ff00', margin: '0 auto 10px auto', animation: 'pulse 1.5s infinite' }}></div>
                            <span style={{ color: '#00ff00', fontWeight: 'bold' }}>🟢 TERHUBUNG AKTIF</span>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                  
                  {waSessions.filter(s => s.isConnected).length > 0 && (
                    <div style={{ padding: '20px', background: 'rgba(0,255,0,0.05)', borderRadius: '12px', border: '1px solid rgba(0,255,0,0.2)' }}>
                      <label style={{ color: 'rgba(255,255,255,0.7)', fontSize: '14px', marginBottom: '8px', display: 'block' }}>Teks Penawaran Khusus:</label>
                      <textarea 
                        value={blastMessage}
                        onChange={(e) => setBlastMessage(e.target.value)}
                        rows="4"
                        style={{ width: '100%', padding: '15px', borderRadius: '8px', background: 'rgba(0,0,0,0.6)', color: 'white', border: '1px solid rgba(255,255,255,0.2)', marginBottom: '15px' }}
                      />
                      
                      <button 
                        className="btn-primary" 
                        disabled={isBlasting || leads.length === 0}
                        onClick={async () => {
                          const activeCount = waSessions.filter(s => s.isConnected).length;
                          if (!window.confirm(`Mulai eksekusi Blast WA ke ${leads.length} nomor menggunakan ${activeCount} mesin rotasi?`)) return;
                          setIsBlasting(true);
                          try {
                            const numbers = leads.map(l => l.phone);
                            await axios.post('http://localhost:3000/api/wa/blast', { numbers, message: blastMessage });
                            alert('Mesin Ghost Blaster (Multi-Session) berhasil dijalankan! Pesan sedang ditembakkan bergiliran di background.');
                          } catch (err) {
                            alert('Gagal memulai Blast!');
                          } finally {
                            setIsBlasting(false);
                          }
                        }}
                        style={{ width: '100%', padding: '15px', background: isBlasting ? 'gray' : 'linear-gradient(90deg, #ff2d42, #ff6b2d)', fontSize: '16px' }}
                      >
                        {isBlasting ? 'Mesin Sedang Berjalan ⚙️...' : `🚀 EKSEKUSI BLAST KE ${leads.length} NOMOR`}
                      </button>
                    </div>
                  )}
                </div>

                <div className="dash-card">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                    <h3>Daftar Nomor WhatsApp ({leads.length})</h3>
                    <button 
                      className="btn-primary"
                      onClick={() => {
                        const allPhones = leads.map(l => l.phone).join('\\n');
                        navigator.clipboard.writeText(allPhones);
                        alert('Semua nomor WA berhasil disalin ke clipboard! Siap di-blast!');
                      }}
                    >
                      Salin Semua Nomor 📋
                    </button>
                  </div>
                  
                  <div className="key-list">
                    {leads.length === 0 ? <p className="empty-state">Belum ada leads yang masuk.</p> : null}
                    {leads.map(lead => (
                      <div className="key-item" key={lead.id}>
                        <div className="key-info">
                          <div className="key-title">
                            <span style={{ fontSize: '20px', marginRight: '10px' }}>📱</span>
                            <strong>{lead.phone}</strong>
                          </div>
                          <div className="key-meta">
                            <span>{new Date(lead.createdAt).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' })}</span>
                            <span>Sumber: {lead.source}</span>
                          </div>
                        </div>
                        <div className="key-actions">
                          <a href={`https://wa.me/${lead.phone.replace(/[^0-9]/g, '')}`} target="_blank" rel="noopener noreferrer" className="btn-secondary" style={{ padding: '8px', fontSize: '12px', textDecoration: 'none' }}>
                            Chat WA 💬
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </>
          ) : null}
        </div>
      </div>
    </>
  )
}

// ============================================
// APP ROUTER
// ============================================
export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/layanan" element={<ServicesPage />} />
        <Route path="/teknologi" element={<TechPage />} />
        <Route path="/kontak" element={<ContactPage />} />
        <Route path="/produk" element={<ProductsPage />} />
        <Route path="/produk/:id" element={<ProductLandingPage />} />
        <Route path="/galeri" element={<GalleryPage />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/ai-workspace" element={<AiWorkspace />} />
      </Routes>

      {/* QR Code PWA Install Pop-up (Desktop Only) */}
      <div 
        className="qr-install-widget"
        style={{
          position: 'fixed',
          bottom: '30px',
          left: '30px',
          background: 'rgba(10, 10, 10, 0.9)',
          backdropFilter: 'blur(10px)',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          padding: '15px',
          borderRadius: '16px',
          boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
          zIndex: 9998,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '10px',
          width: '180px'
        }}
      >
        <style>
          {`
            @media (max-width: 768px) {
              .qr-install-widget { display: none !important; }
            }
          `}
        </style>
        <div style={{ fontSize: '12px', fontWeight: 'bold', color: 'rgba(255,255,255,0.7)', textAlign: 'center', lineHeight: '1.4' }}>
          📱 Scan untuk Install Aplikasi di HP
        </div>
        <img 
          src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=https://alveza-frontend.vercel.app/&bgcolor=ffffff&color=0a0a0a&margin=2" 
          alt="QR Code" 
          style={{ width: '130px', height: '130px', borderRadius: '8px', border: '2px solid white' }} 
        />
      </div>
    </BrowserRouter>
  )
}
