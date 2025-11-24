import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import Navbar from '../../components/layout/Navbar';
import {
  DocumentTextIcon,
  CalendarIcon,
  ClipboardDocumentCheckIcon,
  CheckCircleIcon,
} from '@heroicons/react/24/outline';

const MahasiswaDashboard = () => {
  const { user } = useAuth();

  const quickLinks = [
    {
      title: 'Pendaftaran Seminar',
      description: 'Daftar seminar KP Anda',
      icon: DocumentTextIcon,
      link: '/mahasiswa/seminar',
      color: 'from-blue-500 to-blue-600',
    },
    {
      title: 'Absensi KP',
      description: 'Catat kehadiran harian',
      icon: ClipboardDocumentCheckIcon,
      link: '/mahasiswa/attendance',
      color: 'from-green-500 to-green-600',
    },
    {
      title: 'Jadwal Seminar',
      description: 'Lihat jadwal seminar',
      icon: CalendarIcon,
      link: '/mahasiswa/schedule',
      color: 'from-purple-500 to-purple-600',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600 mt-1">
            Selamat datang kembali, <span className="font-semibold">{user?.name}</span>!
          </p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Status Seminar</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">Belum Daftar</p>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <DocumentTextIcon className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </div>

          <div className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Kehadiran KP</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">25/30</p>
                <p className="text-xs text-gray-500 mt-1">hari hadir</p>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <CheckCircleIcon className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </div>

          <div className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Jadwal Terdekat</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">Belum Ada</p>
              </div>
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                <CalendarIcon className="h-6 w-6 text-purple-600" />
              </div>
            </div>
          </div>
        </div>

        {/* Quick Links */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {quickLinks.map((link, index) => {
            const Icon = link.icon;
            return (
              <Link
                key={index}
                to={link.link}
                className="card hover:shadow-lg transition-all duration-200 group cursor-pointer"
              >
                <div className="flex items-start space-x-4">
                  <div className={`w-12 h-12 bg-gradient-to-br ${link.color} rounded-lg flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform`}>
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 group-hover:text-primary-600 transition-colors">
                      {link.title}
                    </h3>
                    <p className="text-sm text-gray-600 mt-1">{link.description}</p>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Info Card */}
        <div className="card">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Informasi Penting</h2>
          <div className="space-y-3">
            <div className="flex items-start space-x-3 p-3 bg-blue-50 rounded-lg">
              <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
              <p className="text-sm text-gray-700">
                Pastikan Anda melakukan absensi KP setiap hari selama masa praktik
              </p>
            </div>
            <div className="flex items-start space-x-3 p-3 bg-green-50 rounded-lg">
              <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
              <p className="text-sm text-gray-700">
                Daftarkan seminar KP Anda setelah menyelesaikan laporan
              </p>
            </div>
            <div className="flex items-start space-x-3 p-3 bg-purple-50 rounded-lg">
              <div className="w-2 h-2 bg-purple-500 rounded-full mt-2"></div>
              <p className="text-sm text-gray-700">
                Periksa jadwal seminar secara berkala untuk mengetahui jadwal Anda
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MahasiswaDashboard;