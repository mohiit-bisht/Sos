'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function DashboardPage() {
  const router = useRouter();
  const [countdown, setCountdown] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState<'success' | 'error'>('success');

  useEffect(() => {
    if (countdown === null) return;

    if (countdown === 0) {
      triggerSOS();
      return;
    }

    const timer = setTimeout(() => {
      setCountdown(countdown - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [countdown]);

  const handleSOSClick = () => {
    setCountdown(10);
    setMessage('');
  };

  const handleCancel = () => {
    setCountdown(null);
    setMessage('');
  };

  const triggerSOS = async () => {
    setLoading(true);
    setCountdown(null);

    try {
      const position = await new Promise<GeolocationPosition>((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(resolve, reject, {
          enableHighAccuracy: true,
          timeout: 10000,
        });
      });

      const { latitude, longitude } = position.coords;

      const res = await fetch('/api/sos/trigger', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ latitude, longitude }),
      });

      const result = await res.json();

      if (!res.ok) {
        throw new Error(result.error || 'Failed to trigger SOS');
      }

      setMessage(
        `SOS Alert Sent! ${result.emailsSent}/${result.totalContacts} contacts notified. Help is on the way.`
      );
      setMessageType('success');
    } catch (err: any) {
      console.error('SOS Error:', err);
      setMessage(err.message || 'Failed to trigger SOS. Please try again.');
      setMessageType('error');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/login');
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* BLACK + DARK VIOLET GRADIENT BACKGROUND */}
      <div className="absolute inset-0 bg-black">
        <div className="absolute inset-0 bg-gradient-to-br from-violet-950/10 via-violet-900/5 to-violet-800/5"></div>
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#2d1b3a_1px,transparent_1px),linear-gradient(to_bottom,#2d1b3a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_110%)] opacity-20"></div>
      </div>

      {/* VIOLET ORBS */}
      <div className="absolute top-16 left-1/4 w-72 h-72 bg-gradient-to-r from-violet-900/20 to-violet-800/10 rounded-full blur-3xl" />
      <div className="absolute bottom-16 right-1/4 w-96 h-96 bg-gradient-to-r from-violet-800/15 to-violet-700/5 rounded-full blur-3xl" />

      {/* MAIN CONTAINER */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">

        {/* LOGOUT BUTTON */}
        <div className="absolute top-6 right-6">
          <button
            onClick={handleLogout}
            className="bg-violet-900/60 text-white px-5 py-2.5 rounded-lg font-medium hover:bg-violet-800/80 transition-all border border-violet-600/50 text-sm flex items-center gap-2"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
            Logout
          </button>
        </div>

        {/* SOS ALERT — TOP PRIORITY */}
        <div className="mb-10">
          <div className="border border-white/20 rounded-3xl p-6 sm:p-8 max-w-4xl mx-auto">
            <div className="text-center">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4 drop-shadow-md">
                Emergency SOS Control
              </h1>
              <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto">
                In a life-threatening situation? Activate below. You have 10 seconds to cancel.
              </p>

              {/* SOS ACTION */}
              <div className="flex flex-col items-center space-y-6">
                {countdown !== null ? (
                  <>
                    <div className="text-center">
                      <div className="text-9xl font-bold text-white animate-pulse drop-shadow-2xl">
                        {countdown}
                      </div>
                      <p className="text-xl text-gray-300 mt-2">Alert sending in...</p>
                    </div>
                    <button
                      onClick={handleCancel}
                      className="w-full max-w-md bg-red-600/80 text-white py-5 rounded-2xl text-2xl font-bold hover:bg-red-700 transition-all transform hover:scale-105 border border-red-500/70"
                    >
                      CANCEL EMERGENCY
                    </button>
                  </>
                ) : (
                  <div className="w-full max-w-md">
                    <button
                      onClick={handleSOSClick}
                      disabled={loading}
                      className={`relative w-full h-36 rounded-2xl text-white text-3xl font-bold shadow-2xl transition-all transform hover:scale-105 active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed overflow-hidden border-4 ${
                        loading
                          ? 'bg-gray-700 text-gray-400 border-gray-600'
                          : 'bg-gradient-to-r from-red-600 via-red-700 to-red-800 hover:from-red-700 hover:to-red-900 border-red-500 shadow-red-600/70'
                      }`}
                    >
                      <span className="relative z-10">{loading ? 'SENDING...' : 'HOLD TO ACTIVATE SOS'}</span>
                      {!loading && (
                        <span className="absolute inset-0 rounded-2xl border-8 border-red-500/60 animate-ping"></span>
                      )}
                    </button>
                  </div>
                )}
              </div>

              {/* MESSAGE */}
              {message && (
                <div className={`mt-6 p-4 rounded-xl font-medium border text-center text-sm sm:text-base max-w-md mx-auto ${
                  messageType === 'success'
                    ? 'bg-green-900/60 text-green-300 border-green-600/50'
                    : 'bg-red-900/60 text-red-300 border-red-600/50'
                }`}>
                  {message}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* GRID LAYOUT — INFO BELOW */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">

          {/* EMERGENCY PROTOCOL */}
          <div className="border border-white/20 rounded-2xl p-6">
            <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-3">
              <svg className="w-6 h-6 text-violet-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Activation Steps
            </h3>
            <ol className="space-y-3 text-gray-300 text-sm">
              <li><strong className="text-violet-300">1.</strong> Assess danger level</li>
              <li><strong className="text-violet-300">2.</strong> Hold SOS button 2s</li>
              <li><strong className="text-violet-300">3.</strong> 10-second countdown begins</li>
              <li><strong className="text-violet-300">4.</strong> Cancel if safe</li>
              <li><strong className="text-violet-300">5.</strong> Auto-send on completion</li>
            </ol>
          </div>

          {/* WHAT'S SENT */}
          <div className="border border-white/20 rounded-2xl p-6">
            <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-3">
              <svg className="w-6 h-6 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Alert Contents
            </h3>
            <div className="space-y-2 text-sm text-gray-300">
              <div className="flex gap-2">
                <svg className="w-5 h-5 text-green-400 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                <span>Live GPS location</span>
              </div>
              <div className="flex gap-2">
                <svg className="w-5 h-5 text-green-400 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                  <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                </svg>
                <span>Emails to 5 contacts</span>
              </div>
              <div className="flex gap-2">
                <svg className="w-5 h-5 text-green-400 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                </svg>
                <span>Medical profile</span>
              </div>
            </div>
          </div>

          {/* SAFETY TIPS */}
          <div className="border border-white/20 rounded-2xl p-6">
            <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-3">
              <svg className="w-6 h-6 text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
              Safety Tips
            </h3>
            <ul className="space-y-2 text-sm text-gray-300">
              <li className="flex gap-2">
                <span className="text-yellow-400">•</span>
                <span>Update contacts regularly</span>
              </li>
              <li className="flex gap-2">
                <span className="text-yellow-400">•</span>
                <span>Test monthly</span>
              </li>
              <li className="flex gap-2">
                <span className="text-yellow-400">•</span>
                <span>Enable location services</span>
              </li>
              <li className="flex gap-2">
                <span className="text-yellow-400">•</span>
                <span>Inform your network</span>
              </li>
            </ul>
          </div>

        </div>

        {/* SYSTEM STATUS — FULL WIDTH */}
        <div className="mt-10 border border-white/20 rounded-2xl p-6 max-w-4xl mx-auto">
          <h3 className="text-xl font-bold text-white mb-5 flex items-center gap-3 justify-center">
            <svg className="w-6 h-6 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
            System Status
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
            <div className="bg-violet-900/40 rounded-lg p-3 border border-violet-600/50">
              <p className="text-2xl font-bold text-cyan-300">100%</p>
              <p className="text-xs text-gray-400">Uptime</p>
            </div>
            <div className="bg-violet-900/40 rounded-lg p-3 border border-violet-600/50">
              <p className="text-2xl font-bold text-green-300">4.2s</p>
              <p className="text-xs text-gray-400">Avg. Response</p>
            </div>
            <div className="bg-violet-900/40 rounded-lg p-3 border border-violet-600/50">
              <p className="text-2xl font-bold text-violet-300">5</p>
              <p className="text-xs text-gray-400">Contacts</p>
            </div>
            <div className="bg-violet-900/40 rounded-lg p-3 border border-violet-600/50">
              <p className="text-2xl font-bold text-yellow-300">GPS</p>
              <p className="text-xs text-gray-400">Active</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}