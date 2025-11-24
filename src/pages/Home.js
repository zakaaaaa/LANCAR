import React from 'react';
import { Link } from 'react-router-dom';
import {
  AcademicCapIcon,
  ClipboardDocumentCheckIcon,
  CalendarDaysIcon,
  DocumentTextIcon,
  UserGroupIcon,
  ShieldCheckIcon,
  ArrowRightIcon,
  CheckCircleIcon,
} from '@heroicons/react/24/outline';

const Home = () => {
  const features = [
    {
      icon: ClipboardDocumentCheckIcon,
      title: 'Absensi Digital',
      description: 'Catat kehadiran KP dengan foto dan geolocation real-time',
      color: 'from-green-500 to-green-600',
    },
    {
      icon: DocumentTextIcon,
      title: 'Pendaftaran Online',
      description: 'Daftar seminar KP tanpa perlu datang ke kampus',
      color: 'from-blue-500 to-blue-600',
    },
    {
      icon: CalendarDaysIcon,
      title: 'Penjadwalan Otomatis',
      description: 'Sistem penjadwalan seminar yang terintegrasi',
      color: 'from-purple-500 to-purple-600',
    },
    {
      icon: ShieldCheckIcon,
      title: 'ACC Digital',
      description: 'Persetujuan dosen secara digital, cepat dan mudah',
      color: 'from-orange-500 to-orange-600',
    },
    {
      icon: UserGroupIcon,
      title: 'Multi Role',
      description: 'Akses untuk Mahasiswa, Dosen, dan Admin',
      color: 'from-red-500 to-red-600',
    },
    {
      icon: AcademicCapIcon,
      title: 'Transparansi',
      description: 'Pantau status pendaftaran secara real-time',
      color: 'from-indigo-500 to-indigo-600',
    },
  ];

  const benefits = [
    'Proses pendaftaran seminar KP yang mudah dan cepat',
    'Absensi harian dengan verifikasi foto dan lokasi',
    'Tracking status pengajuan secara real-time',
    'Notifikasi otomatis untuk setiap update',
    'Dashboard yang informatif dan user-friendly',
    'Terintegrasi dengan sistem akademik',
  ];

  const stats = [
    { number: '1000+', label: 'Mahasiswa Aktif' },
    { number: '50+', label: 'Dosen Pembimbing' },
    { number: '500+', label: 'Seminar Terlaksana' },
    { number: '99%', label: 'Kepuasan Pengguna' },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Navbar */}
      <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md border-b border-gray-200 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              {/* Logo Image - Ganti src dengan path logo Anda */}
              <img 
                src="/logo.png" 
                alt="LANCAR Logo" 
                className="w-10 h-10 object-contain"
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.nextElementSibling.style.display = 'flex';
                }}
              />
              {/* Fallback logo */}
              <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-700 rounded-lg items-center justify-center hidden">
                <span className="text-white font-bold text-xl font-montserrat">L</span>
              </div>
              
              <div>
                <h1 className="text-xl font-bold text-gray-900 font-futura tracking-wide">LANCAR</h1>
                <p className="text-xs text-gray-500 font-montserrat">Universitas Lampung</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <Link
                to="/login"
                className="text-gray-700 hover:text-primary-600 font-medium transition-colors font-montserrat"
              >
                Masuk
              </Link>
              <Link
                to="/login"
                className="btn-primary"
              >
                Mulai Sekarang
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <div className="inline-flex items-center space-x-2 bg-primary-50 text-primary-700 px-4 py-2 rounded-full text-sm font-medium mb-6 font-montserrat">
              <span className="w-2 h-2 bg-primary-500 rounded-full animate-pulse"></span>
              <span>Sistem Informasi Terbaru</span>
            </div>
            
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 font-futura">
              Layanan Administrasi
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-secondary-600">
                Digital Seminar KP
              </span>
            </h1>
            
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto font-montserrat">
              Sistem informasi terpadu untuk pendaftaran, penjadwalan, dan manajemen seminar Kerja Praktik di Jurusan Teknik Informatika Universitas Lampung
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
              <Link
                to="/login"
                className="btn-primary flex items-center space-x-2 text-lg px-8 py-4"
              >
                <span>Mulai Sekarang</span>
                <ArrowRightIcon className="h-5 w-5" />
              </Link>
              <a
                href="#features"
                className="btn-secondary text-lg px-8 py-4"
              >
                Pelajari Lebih Lanjut
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-gradient-to-r from-primary-600 to-secondary-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-white mb-2 font-futura">
                  {stat.number}
                </div>
                <div className="text-primary-100 font-medium font-montserrat">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4 font-futura">
              Fitur Unggulan
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto font-montserrat">
              Semua yang Anda butuhkan untuk mengelola Kerja Praktik dalam satu platform
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={index}
                  className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 group cursor-pointer"
                >
                  <div className={`w-14 h-14 bg-gradient-to-br ${feature.color} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                    <Icon className="h-7 w-7 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3 font-futura">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 font-montserrat">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6 font-futura">
                Mengapa Memilih LANCAR?
              </h2>
              <p className="text-xl text-gray-600 mb-8 font-montserrat">
                Sistem yang dirancang khusus untuk mempermudah proses administrasi Kerja Praktik dengan teknologi terkini
              </p>

              <div className="space-y-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <CheckCircleIcon className="h-6 w-6 text-green-500 flex-shrink-0 mt-1" />
                    <p className="text-gray-700 font-montserrat">{benefit}</p>
                  </div>
                ))}
              </div>

              <Link
                to="/login"
                className="btn-primary inline-flex items-center space-x-2 mt-8"
              >
                <span>Mulai Gunakan LANCAR</span>
                <ArrowRightIcon className="h-5 w-5" />
              </Link>
            </div>

            <div className="relative">
              <div className="bg-gradient-to-br from-primary-500 to-secondary-600 rounded-3xl p-8 shadow-2xl">
                <div className="bg-white rounded-2xl p-6 space-y-4">
                  <div className="flex items-center space-x-3 pb-4 border-b">
                    <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center">
                      <CheckCircleIcon className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900 font-montserrat">Status: Approved</p>
                      <p className="text-sm text-gray-500 font-montserrat">Pengajuan Seminar KP</p>
                    </div>
                  </div>

                  <div className="space-y-3 font-montserrat">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Dosen Pembimbing</span>
                      <span className="font-semibold text-gray-900">Dr. Ahmad</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Tanggal Seminar</span>
                      <span className="font-semibold text-gray-900">25 Nov 2025</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Ruangan</span>
                      <span className="font-semibold text-gray-900">Lab 301</span>
                    </div>
                  </div>

                  <div className="pt-4">
                    <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                      <p className="text-sm text-green-800 font-medium font-montserrat">
                        ✓ Absensi: 28/30 hari (93%)
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="absolute -top-6 -right-6 w-24 h-24 bg-secondary-200 rounded-full blur-3xl opacity-50"></div>
              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-primary-200 rounded-full blur-3xl opacity-50"></div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-primary-600 to-secondary-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-6 font-futura">
            Siap Memulai Perjalanan KP Anda?
          </h2>
          <p className="text-xl text-primary-100 mb-8 font-montserrat">
            Bergabunglah dengan ribuan mahasiswa yang sudah menggunakan LANCAR untuk mengelola Kerja Praktik mereka
          </p>
          <Link
            to="/login"
            className="inline-flex items-center space-x-2 bg-white text-primary-600 hover:bg-gray-50 font-semibold py-4 px-8 rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl font-montserrat"
          >
            <span>Mulai Sekarang - Gratis</span>
            <ArrowRightIcon className="h-5 w-5" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <img 
                  src="/logo.png" 
                  alt="LANCAR Logo" 
                  className="w-10 h-10 object-contain"
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.nextElementSibling.style.display = 'flex';
                  }}
                />
                <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-700 rounded-lg items-center justify-center hidden">
                  <span className="text-white font-bold text-xl font-montserrat">L</span>
                </div>
                <div>
                  <h3 className="text-white font-bold font-futura">LANCAR</h3>
                  <p className="text-xs font-montserrat">Universitas Lampung</p>
                </div>
              </div>
              <p className="text-sm font-montserrat">
                Sistem Informasi Pendaftaran dan Penjadwalan Seminar Kerja Praktik
              </p>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-4 font-futura">Kontak</h4>
              <div className="space-y-2 text-sm font-montserrat">
                <p>Jurusan Teknik Informatika</p>
                <p>Fakultas Teknik</p>
                <p>Universitas Lampung</p>
                <p>Bandar Lampung, Indonesia</p>
              </div>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-4 font-futura">Link Cepat</h4>
              <div className="space-y-2 text-sm font-montserrat">
                <Link to="/login" className="block hover:text-white transition-colors">
                  Login
                </Link>
                <a href="#features" className="block hover:text-white transition-colors">
                  Fitur
                </a>
                <a href="https://unila.ac.id" className="block hover:text-white transition-colors" target="_blank" rel="noopener noreferrer">
                  Website Unila
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm font-montserrat">
            <p>© 2025 LANCAR - Teknik Informatika Universitas Lampung. All rights reserved.</p>
            <p className="mt-2 text-gray-500">
              Developed by: Zaka Kurnia Rahman, Abid Maisen, Habib Pandya
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;