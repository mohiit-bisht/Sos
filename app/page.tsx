
import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-red-600 to-orange-500 flex items-center justify-center p-4">
      <div className="text-center max-w-3xl">
        <h1 className="text-6xl font-bold text-white mb-6">
          🚨 Emergency SOS Alert System
        </h1>
        <p className="text-xl text-white mb-12 opacity-90">
          Instant emergency alerts to your loved ones with location tracking
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/register"
            className="bg-white text-red-600 px-8 py-4 rounded-lg text-lg font-bold hover:bg-gray-100 transition transform hover:scale-105"
          >
            Get Started
          </Link>
          <Link
            href="/login"
            className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-lg text-lg font-bold hover:bg-white hover:text-red-600 transition transform hover:scale-105"
          >
            Login
          </Link>
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 text-white">
          <div className="bg-white bg-opacity-20 backdrop-blur-lg rounded-xl p-6">
            <div className="text-4xl mb-3">📍</div>
            <h3 className="font-bold text-lg mb-2">Live Location</h3>
            <p className="text-sm opacity-90">
              Automatic GPS tracking sends your exact location
            </p>
          </div>

          <div className="bg-white bg-opacity-20 backdrop-blur-lg rounded-xl p-6">
            <div className="text-4xl mb-3">📧</div>
            <h3 className="font-bold text-lg mb-2">Instant Alerts</h3>
            <p className="text-sm opacity-90">
              Emails sent to 5 emergency contacts instantly
            </p>
          </div>

          <div className="bg-white bg-opacity-20 backdrop-blur-lg rounded-xl p-6">
            <div className="text-4xl mb-3">🩺</div>
            <h3 className="font-bold text-lg mb-2">Medical Info</h3>
            <p className="text-sm opacity-90">
              Includes blood group and medical conditions
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}