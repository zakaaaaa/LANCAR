import React, { useState } from 'react';
import { format } from 'date-fns';
import { id } from 'date-fns/locale';
import Navbar from '../../components/layout/Navbar';
import AttendanceCamera from '../../components/mahasiswa/AttendanceCamera';
import Alert from '../../components/common/Alert';
import {
  CameraIcon,
  CheckCircleIcon,
  XCircleIcon,
  ClockIcon,
  MapPinIcon,
  CalendarIcon,
} from '@heroicons/react/24/outline';

const Attendance = () => {
  const [showCamera, setShowCamera] = useState(false);
  const [attendanceData, setAttendanceData] = useState({
    todayAttendance: null,
    history: [
      {
        id: 1,
        date: '2025-01-15',
        checkin_time: '2025-01-15T08:15:00',
        status: 'present',
        latitude: -5.3971,
        longitude: 105.2668,
      },
      {
        id: 2,
        date: '2025-01-14',
        checkin_time: '2025-01-14T08:10:00',
        status: 'present',
        latitude: -5.3971,
        longitude: 105.2668,
      },
    ],
    stats: {
      total: 30,
      present: 27,
      absent: 3,
      percentage: 90,
    },
  });
  const [alert, setAlert] = useState({ show: false, type: '', message: '' });

  const handleAttendanceSuccess = (data) => {
    setShowCamera(false);
    setAlert({
      show: true,
      type: 'success',
      message: 'Absensi berhasil dicatat!',
    });
    
    setAttendanceData(prev => ({
      ...prev,
      todayAttendance: {
        checkin_time: new Date().toISOString(),
        status: 'present',
        latitude: -5.3971,
        longitude: 105.2668,
      },
      stats: {
        ...prev.stats,
        present: prev.stats.present + 1,
        percentage: Math.round(((prev.stats.present + 1) / prev.stats.total) * 100),
      }
    }));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Absensi Kerja Praktik</h1>
          <p className="text-gray-600 mt-1">Catat kehadiran Anda setiap hari selama KP</p>
        </div>

        {alert.show && (
          <Alert
            type={alert.type}
            message={alert.message}
            onClose={() => setAlert({ show: false, type: '', message: '' })}
            className="mb-6"
          />
        )}

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Hari</p>
                <p className="text-3xl font-bold text-gray-900 mt-1">{attendanceData.stats.total}</p>
              </div>
              <CalendarIcon className="h-10 w-10 text-gray-400" />
            </div>
          </div>

          <div className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Hadir</p>
                <p className="text-3xl font-bold text-green-600 mt-1">{attendanceData.stats.present}</p>
              </div>
              <CheckCircleIcon className="h-10 w-10 text-green-500" />
            </div>
          </div>

          <div className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Tidak Hadir</p>
                <p className="text-3xl font-bold text-red-600 mt-1">{attendanceData.stats.absent}</p>
              </div>
              <XCircleIcon className="h-10 w-10 text-red-500" />
            </div>
          </div>

          <div className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Persentase</p>
                <p className="text-3xl font-bold text-primary-600 mt-1">{attendanceData.stats.percentage}%</p>
              </div>
              <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
                <span className="text-primary-600 font-bold">%</span>
              </div>
            </div>
          </div>
        </div>

        {/* Check-in Card */}
        <div className="card mb-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-xl font-bold text-gray-900">Absensi Hari Ini</h2>
              <p className="text-gray-600 text-sm mt-1">
                {format(new Date(), 'EEEE, dd MMMM yyyy', { locale: id })}
              </p>
            </div>
            <ClockIcon className="h-8 w-8 text-gray-400" />
          </div>

          {attendanceData.todayAttendance ? (
            <div className="bg-green-50 border border-green-200 rounded-lg p-6">
              <div className="flex items-start space-x-4">
                <CheckCircleIcon className="h-8 w-8 text-green-600 flex-shrink-0" />
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-green-900">Anda Sudah Absen Hari Ini</h3>
                  <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-green-700 font-medium">Waktu Check-in:</p>
                      <p className="text-green-900">
                        {format(new Date(attendanceData.todayAttendance.checkin_time), 'HH:mm:ss')}
                      </p>
                    </div>
                    <div>
                      <p className="text-green-700 font-medium">Lokasi:</p>
                      <p className="text-green-900">
                        {attendanceData.todayAttendance.latitude.toFixed(4)}, {attendanceData.todayAttendance.longitude.toFixed(4)}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div>
              <p className="text-gray-600 mb-6">
                Anda belum melakukan absensi hari ini. Klik tombol di bawah untuk check-in.
              </p>
              <button
                onClick={() => setShowCamera(true)}
                className="btn-primary flex items-center space-x-2"
              >
                <CameraIcon className="h-5 w-5" />
                <span>Check-in Sekarang</span>
              </button>
            </div>
          )}
        </div>

        {/* History */}
        <div className="card">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Riwayat Absensi</h2>

          {attendanceData.history.length === 0 ? (
            <div className="text-center py-12">
              <CalendarIcon className="h-16 w-16 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500">Belum ada riwayat absensi</p>
            </div>
          ) : (
            <div className="space-y-3">
              {attendanceData.history.map((record, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  <div className="flex items-center space-x-4">
                    {record.status === 'present' ? (
                      <CheckCircleIcon className="h-6 w-6 text-green-500" />
                    ) : (
                      <XCircleIcon className="h-6 w-6 text-red-500" />
                    )}
                    <div>
                      <p className="font-semibold text-gray-900">
                        {format(new Date(record.date), 'EEEE, dd MMMM yyyy', { locale: id })}
                      </p>
                      <div className="flex items-center space-x-4 text-sm text-gray-600 mt-1">
                        <span className="flex items-center space-x-1">
                          <ClockIcon className="h-4 w-4" />
                          <span>{format(new Date(record.checkin_time), 'HH:mm:ss')}</span>
                        </span>
                        <span className="flex items-center space-x-1">
                          <MapPinIcon className="h-4 w-4" />
                          <span>
                            {record.latitude.toFixed(4)}, {record.longitude.toFixed(4)}
                          </span>
                        </span>
                      </div>
                    </div>
                  </div>
                  <span className={record.status === 'present' ? 'badge-success' : 'badge-danger'}>
                    {record.status === 'present' ? 'Hadir' : 'Tidak Hadir'}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {showCamera && (
        <AttendanceCamera
          onSuccess={handleAttendanceSuccess}
          onClose={() => setShowCamera(false)}
        />
      )}
    </div>
  );
};

export default Attendance;