'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function RegisterPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    bloodGroup: '',
    medicalConditions: '',
    emergencyContact1: '',
    emergencyContact2: '',
    emergencyContact3: '',
    emergencyContact4: '',
    emergencyContact5: '',
  });

  const bloodGroups = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = async () => {
    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const result = await res.json();

      if (!res.ok) {
        throw new Error(result.error || 'Registration failed');
      }

      router.push('/dashboard');
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen relative flex items-center justify-center p-4 sm:p-6 md:p-8 overflow-hidden">
      {/* BLACK BASE + DARK VIOLET GRADIENT */}
      <div className="absolute inset-0 bg-black">
        <div className="absolute inset-0 bg-gradient-to-br from-violet-950/10 via-violet-900/5 to-violet-800/5"></div>
        {/* SUBTLE GRID */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#2d1b3a_1px,transparent_1px),linear-gradient(to_bottom,#2d1b3a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_110%)] opacity-20"></div>
      </div>

      {/* VIOLET ORBS */}
      <div className="absolute top-16 left-1/4 w-64 h-64 bg-gradient-to-r from-violet-900/20 to-violet-800/10 rounded-full blur-3xl" />
      <div className="absolute bottom-16 right-1/4 w-80 h-80 bg-gradient-to-r from-violet-800/15 to-violet-700/5 rounded-full blur-3xl" />

      {/* FORM CARD — MERGED, THIN WHITE BORDER */}
      <div className="relative z-10 w-full max-w-4xl mx-auto">
        <div className="border border-white/20 rounded-3xl p-6 sm:p-8 md:p-10">
          {/* HEADER */}
          <div className="text-center mb-8">
            <div className="inline-block p-3 bg-violet-900/50 rounded-2xl mb-4 border border-violet-700/50">
              <svg className="w-12 h-12 text-violet-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-2 drop-shadow-md">
              SOS Alert System
            </h1>
            <p className="text-lg sm:text-xl text-gray-300">
              Create your emergency profile
            </p>
          </div>

          {/* ERROR MESSAGE */}
          {error && (
            <div className="bg-red-900/50 border border-red-600/40 text-red-300 px-5 py-4 rounded-xl mb-6 flex items-center gap-3">
              <svg className="w-6 h-6 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
              </svg>
              <span className="text-sm sm:text-base">{error}</span>
            </div>
          )}

          {/* FORM */}
          <div className="space-y-6">
            {/* NAME & EMAIL */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-semibold text-violet-300 mb-2">
                  Full Name <span className="text-violet-400">*</span>
                </label>
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-transparent border border-violet-500/50 rounded-xl text-gray-100 placeholder-gray-500 focus:outline-none focus:border-violet-400 focus:ring-2 focus:ring-violet-500/30 transition-all"
                  placeholder="Enter your full name"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-violet-300 mb-2">
                  Email Address <span className="text-violet-400">*</span>
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-transparent border border-violet-500/50 rounded-xl text-gray-100 placeholder-gray-500 focus:outline-none focus:border-violet-400 focus:ring-2 focus:ring-violet-500/30 transition-all"
                  placeholder="your@email.com"
                />
              </div>
            </div>

            {/* PASSWORD & BLOOD GROUP */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-semibold text-violet-300 mb-2">
                  Password <span className="text-violet-400">*</span>
                </label>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  minLength={6}
                  className="w-full px-4 py-3 bg-transparent border border-violet-500/50 rounded-xl text-gray-100 placeholder-gray-500 focus:outline-none focus:border-violet-400 focus:ring-2 focus:ring-violet-500/30 transition-all"
                  placeholder="Min. 6 characters"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-violet-300 mb-2">
                  Blood Group <span className="text-violet-400">*</span>
                </label>
                <select
                  name="bloodGroup"
                  value={formData.bloodGroup}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-transparent border border-violet-500/50 rounded-xl text-gray-100 focus:outline-none focus:border-violet-400 focus:ring-2 focus:ring-violet-500/30 transition-all appearance-none"
                  style={{ backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%239ca3af' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e")`, backgroundPosition: 'right 0.5rem center', backgroundRepeat: 'no-repeat', backgroundSize: '1.5em' }}
                >
                  <option value="" className="bg-black">Select Blood Group</option>
                  {bloodGroups.map((group) => (
                    <option key={group} value={group} className="bg-black text-white">
                      {group}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* MEDICAL CONDITIONS */}
            <div>
              <label className="block text-sm font-semibold text-violet-300 mb-2">
                Medical Conditions
              </label>
              <textarea
                name="medicalConditions"
                value={formData.medicalConditions}
                onChange={handleChange}
                rows={3}
                className="w-full px-4 py-3 bg-transparent border border-violet-500/50 rounded-xl text-gray-100 placeholder-gray-500 focus:outline-none focus:border-violet-400 focus:ring-2 focus:ring-violet-500/30 transition-all resize-none"
                placeholder="List any medical conditions, allergies, or medications (Optional)"
              />
            </div>

            {/* EMERGENCY CONTACTS */}
            <div className="border-t border-white/10 pt-6">
              <div className="flex items-center gap-2 mb-4">
                <svg className="w-6 h-6 text-violet-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
                <h3 className="font-bold text-violet-300 text-lg sm:text-xl">
                  Emergency_contacts <span className="text-violet-400">*</span>
                </h3>
              </div>
              <p className="text-gray-400 text-sm mb-4">Add 5 emergency contact email addresses</p>
              <div className="space-y-3">
                {[1, 2, 3, 4, 5].map((num) => (
                  <div key={num} className="relative">
                    <div className="absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 bg-violet-900/50 rounded-lg flex items-center justify-center border border-violet-700/50">
                      <span className="text-violet-300 text-sm font-bold">{num}</span>
                    </div>
                    <input
                      name={`emergencyContact${num}`}
                      value={formData[`emergencyContact${num}` as keyof typeof formData]}
                      onChange={handleChange}
                      required
                      className="w-full pl-14 pr-4 py-3 bg-transparent border border-violet-500/50 rounded-xl text-gray-100 placeholder-gray-500 focus:outline-none focus:border-violet-400 focus:ring-2 focus:ring-violet-500/30 transition-all"
                      placeholder={`contact${num}@email.com`}
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* SUBMIT BUTTON */}
            <button
              onClick={handleSubmit}
              disabled={loading}
              className="w-full bg-gradient-to-r from-violet-600 to-violet-800 hover:from-violet-700 hover:to-violet-900 text-white py-4 rounded-xl font-bold text-lg shadow-lg shadow-violet-900/40 transition-all transform hover:scale-[1.02] disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:scale-100 flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Creating Account...
                </>
              ) : (
                'Create Emergency Profile'
              )}
            </button>
          </div>

          {/* LOGIN LINK */}
          <div className="mt-8 text-center">
            <p className="text-gray-400 text-sm sm:text-base">
              Already have an account?{' '}
              <Link href="/login" className="text-violet-400 hover:text-violet-300 font-semibold transition">
                Sign in here
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}