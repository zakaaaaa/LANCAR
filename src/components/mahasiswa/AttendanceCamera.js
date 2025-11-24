import React, { useState, useRef, useCallback, useEffect } from 'react';
import Webcam from 'react-webcam';
import { format } from 'date-fns';
import { id } from 'date-fns/locale';
import api, { MAHASISWA_ENDPOINTS } from '../../config/api';
import Alert from '../common/Alert';
import LoadingSpinner from '../common/LoadingSpinner';
import {
  CameraIcon,
  MapPinIcon,
  ClockIcon,
  XMarkIcon,
} from '@heroicons/react/24/outline';

const AttendanceCamera = ({ onSuccess, onClose }) => {
  const webcamRef = useRef(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [capturedImage, setCapturedImage] = useState(null);
  const [location, setLocation] = useState(null);
  const [gettingLocation, setGettingLocation] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const getCurrentLocation = useCallback(() => {
    setGettingLocation(true);
    setError('');

    if (!navigator.geolocation) {
      setError('Geolocation tidak didukung oleh browser Anda');
      setGettingLocation(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocation({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          accuracy: position.coords.accuracy,
        });
        setGettingLocation(false);
        setSuccess('Lokasi berhasil didapatkan');
        setTimeout(() => setSuccess(''), 2000);
      },
      (error) => {
        console.error('Error getting location:', error);
        setError('Gagal mendapatkan lokasi. Pastikan Anda mengizinkan akses lokasi.');
        setGettingLocation(false);
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0,
      }
    );
  }, []);

  const capturePhoto = useCallback(() => {
    const imageSrc = webcamRef.current.getScreenshot();
    setCapturedImage(imageSrc);
  }, [webcamRef]);

  const submitAttendance = async () => {
    if (!capturedImage) {
      setError('Silakan ambil foto terlebih dahulu');
      return;
    }

    if (!location) {
      setError('Silakan dapatkan lokasi terlebih dahulu');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await fetch(capturedImage);
      const blob = await response.blob();

      const formData = new FormData();
      formData.append('photo', blob, 'attendance.jpg');
      formData.append('latitude', location.latitude);
      formData.append('longitude', location.longitude);
      formData.append('accuracy', location.accuracy);
      formData.append('timestamp', new Date().toISOString());

      const result = await api.post(MAHASISWA_ENDPOINTS.CHECKIN, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      setSuccess('Absensi berhasil dicatat!');
      
      setTimeout(() => {
        if (onSuccess) {
          onSuccess(result.data);
        }
      }, 1500);

    } catch (err) {
      console.error('Attendance submission failed:', err);
      setError(err.response?.data?.message || 'Gagal mencatat absensi');
    } finally {
      setLoading(false);
    }
  };

  const retakePhoto = () => {
    setCapturedImage(null);
    setSuccess('');
  };

  const videoConstraints = {
    width: 1280,
    height: 720,
    facingMode: 'user',
  };

  const currentDate = format(currentTime, 'EEEE, dd MMMM yyyy', { locale: id });
  const formattedTime = format(currentTime, 'HH:mm:ss', { locale: id });

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="bg-gradient-to-r from-primary-600 to-primary-700 p-6 rounded-t-2xl">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-white flex items-center space-x-2">
                <CameraIcon className="h-7 w-7" />
                <span>Absensi KP</span>
              </h2>
              <p className="text-primary-100 text-sm mt-1">{currentDate}</p>
            </div>
            <button
              onClick={onClose}
              className="text-white hover:bg-white/20 p-2 rounded-lg transition-colors"
            >
              <XMarkIcon className="h-6 w-6" />
            </button>
          </div>
        </div>

        <div className="p-6 space-y-6">
          {error && <Alert type="error" message={error} onClose={() => setError('')} />}
          {success && <Alert type="success" message={success} />}

          <div className="flex items-center justify-center space-x-2 text-gray-600">
            <ClockIcon className="h-5 w-5" />
            <span className="text-lg font-semibold">{formattedTime}</span>
          </div>

          {/* Camera Display */}
          <div className="relative aspect-video bg-gray-900 rounded-xl overflow-hidden">
            {!capturedImage ? (
              <Webcam
                ref={webcamRef}
                audio={false}
                screenshotFormat="image/jpeg"
                videoConstraints={videoConstraints}
                className="w-full h-full object-cover"
                mirrored={true}
              />
            ) : (
              <img src={capturedImage} alt="Captured" className="w-full h-full object-cover" />
            )}

            <div className="absolute bottom-4 left-4 right-4">
              <div className="bg-black/60 backdrop-blur-sm rounded-lg p-3 text-white text-sm">
                <div className="flex items-center space-x-2">
                  <MapPinIcon className="h-4 w-4" />
                  {location ? (
                    <span className="flex-1">
                      Lokasi: {location.latitude.toFixed(6)}, {location.longitude.toFixed(6)}
                    </span>
                  ) : (
                    <span className="flex-1">Lokasi belum didapatkan</span>
                  )}
                </div>
              </div>
            </div>
          </div>

          {!location && (
            <button
              onClick={getCurrentLocation}
              disabled={gettingLocation}
              className="w-full btn-secondary flex items-center justify-center space-x-2"
            >
              {gettingLocation ? (
                <>
                  <LoadingSpinner size="sm" />
                  <span>Mendapatkan Lokasi...</span>
                </>
              ) : (
                <>
                  <MapPinIcon className="h-5 w-5" />
                  <span>Dapatkan Lokasi Saya</span>
                </>
              )}
            </button>
          )}

          <div className="grid grid-cols-2 gap-4">
            {!capturedImage ? (
              <button
                onClick={capturePhoto}
                disabled={!location}
                className="col-span-2 btn-primary flex items-center justify-center space-x-2"
              >
                <CameraIcon className="h-5 w-5" />
                <span>Ambil Foto</span>
              </button>
            ) : (
              <>
                <button onClick={retakePhoto} className="btn-secondary">
                  Ambil Ulang
                </button>
                <button
                  onClick={submitAttendance}
                  disabled={loading}
                  className="btn-primary flex items-center justify-center space-x-2"
                >
                  {loading ? (
                    <>
                      <LoadingSpinner size="sm" />
                      <span>Memproses...</span>
                    </>
                  ) : (
                    <span>Submit Absensi</span>
                  )}
                </button>
              </>
            )}
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <h4 className="font-semibold text-blue-900 mb-2">Petunjuk:</h4>
            <ul className="text-sm text-blue-700 space-y-1">
              <li>1. Klik "Dapatkan Lokasi Saya" untuk mendapatkan koordinat</li>
              <li>2. Pastikan wajah Anda terlihat jelas di kamera</li>
              <li>3. Klik "Ambil Foto" untuk mengambil gambar</li>
              <li>4. Klik "Submit Absensi" untuk menyimpan kehadiran</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AttendanceCamera;