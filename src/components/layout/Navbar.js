import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import {
  Bars3Icon,
  XMarkIcon,
  UserCircleIcon,
  ArrowRightOnRectangleIcon,
  HomeIcon,
  CalendarIcon,
  ClipboardDocumentCheckIcon,
} from '@heroicons/react/24/outline';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const getMenuItems = () => {
    if (!user) return [];

    switch (user.role) {
      case 'mahasiswa':
        return [
          { name: 'Dashboard', path: '/mahasiswa/dashboard', icon: HomeIcon },
          { name: 'Absensi KP', path: '/mahasiswa/attendance', icon: ClipboardDocumentCheckIcon },
          { name: 'Jadwal', path: '/mahasiswa/schedule', icon: CalendarIcon },
        ];
      default:
        return [{ name: 'Dashboard', path: '/dashboard', icon: HomeIcon }];
    }
  };

  const menuItems = getMenuItems();

  return (
    <nav className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/mahasiswa/dashboard" className="flex items-center space-x-3">
              {/* Logo Image - Ganti src dengan path logo Anda */}
              <img 
                src="/logo.png" 
                alt="LANCAR Logo" 
                className="w-10 h-10 object-contain"
                onError={(e) => {
                  // Fallback jika logo tidak ditemukan
                  e.target.style.display = 'none';
                  e.target.nextElementSibling.style.display = 'flex';
                }}
              />
              {/* Fallback logo jika image tidak ada */}
              <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-700 rounded-lg items-center justify-center hidden">
                <span className="text-white font-bold text-xl font-montserrat">L</span>
              </div>
              
              <div className="hidden sm:block">
                <h1 className="text-xl font-bold text-gray-900 font-futura tracking-wide">LANCAR</h1>
                <p className="text-xs text-gray-500 font-montserrat">Layanan Administrasi Digital</p>
              </div>
            </Link>
          </div>

          <div className="hidden md:flex items-center space-x-1">
            {menuItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className="flex items-center space-x-2 px-4 py-2 rounded-lg text-gray-700 hover:bg-gray-100 hover:text-primary-600 transition-colors font-montserrat"
                >
                  <Icon className="h-5 w-5" />
                  <span className="font-medium">{item.name}</span>
                </Link>
              );
            })}
          </div>

          <div className="flex items-center space-x-4">
            <div className="hidden md:block text-right">
              <p className="text-sm font-semibold text-gray-900 font-montserrat">{user?.name}</p>
              <p className="text-xs text-gray-500 capitalize font-montserrat">{user?.role}</p>
            </div>
            
            <div className="relative">
              <button
                onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
                className="flex items-center p-2 rounded-lg hover:bg-gray-100"
              >
                <div className="w-10 h-10 bg-gradient-to-br from-primary-400 to-secondary-500 rounded-full flex items-center justify-center">
                  <span className="text-white font-semibold font-montserrat">
                    {user?.name?.charAt(0).toUpperCase()}
                  </span>
                </div>
              </button>

              {profileDropdownOpen && (
                <>
                  <div 
                    className="fixed inset-0 z-10" 
                    onClick={() => setProfileDropdownOpen(false)}
                  ></div>
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border py-1 z-20">
                    <button
                      onClick={handleLogout}
                      className="flex items-center space-x-2 w-full px-4 py-2 text-sm text-red-600 hover:bg-red-50 font-montserrat"
                    >
                      <ArrowRightOnRectangleIcon className="h-5 w-5" />
                      <span>Keluar</span>
                    </button>
                  </div>
                </>
              )}
            </div>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-gray-100"
            >
              {mobileMenuOpen ? <XMarkIcon className="h-6 w-6" /> : <Bars3Icon className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden border-t">
          <div className="px-2 pt-2 pb-3 space-y-1">
            {menuItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className="flex items-center space-x-3 px-3 py-2 rounded-lg text-gray-700 hover:bg-gray-100 font-montserrat"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <Icon className="h-5 w-5" />
                  <span className="font-medium">{item.name}</span>
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;