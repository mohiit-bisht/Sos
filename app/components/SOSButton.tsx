// FILE: src/components/SOSButton.tsx
'use client'

import { useState } from 'react'
import toast from 'react-hot-toast'

export default function SOSButton() {
  const [isCountdown, setIsCountdown] = useState(false)
  const [countdown, setCountdown] = useState(10)
  const [loading, setLoading] = useState(false)
  let countdownInterval: NodeJS.Timeout

  const getLocation = (): Promise<{ latitude: number; longitude: number }> => {
    return new Promise((resolve, reject) => {
      if (!navigator.geolocation) {
        reject(new Error('Geolocation is not supported by your browser'))
        return
      }

      navigator.geolocation.getCurrentPosition(
        (position) => {
          resolve({
            latitude: position.coords.latitude,
            longitude: position.coords.longitude
          })
        },
        (error) => {
          reject(new Error('Unable to retrieve location: ' + error.message))
        },
        {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 0
        }
      )
    })
  }

  const triggerSOS = async () => {
    setLoading(true)

    try {
      // Get current location
      toast.loading('Getting your location...')
      const location = await getLocation()
      toast.dismiss()

      // Send SOS alert
      const response = await fetch('/api/sos/trigger', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(location)
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Failed to send SOS')
      }

      toast.success(`SOS sent to ${data.sent}/${data.total} contacts!`)
    } catch (error: any) {
      toast.error(error.message)
    } finally {
      setLoading(false)
    }
  }

  const handleSOSClick = () => {
    setIsCountdown(true)
    setCountdown(10)

    countdownInterval = setInterval(() => {
      setCountdown(prev => {
        if (prev <= 1) {
          clearInterval(countdownInterval)
          setIsCountdown(false)
          triggerSOS()
          return 10
        }
        return prev - 1
      })
    }, 1000)
  }

  const handleCancel = () => {
    clearInterval(countdownInterval)
    setIsCountdown(false)
    setCountdown(10)
    toast.success('SOS cancelled')
  }

  if (isCountdown) {
    return (
      <div className="text-center space-y-8">
        {/* Countdown Circle */}
        <div className="relative inline-block">
          <div className="absolute inset-0 bg-red-500/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="relative bg-gradient-to-br from-red-600 to-red-700 rounded-full w-72 h-72 flex items-center justify-center border-8 border-red-500/30 shadow-2xl shadow-red-500/50">
            <div className="text-center">
              <div className="text-9xl font-black text-white animate-pulse drop-shadow-2xl">
                {countdown}
              </div>
              <div className="text-white/80 text-xl font-semibold mt-2">
                seconds
              </div>
            </div>
          </div>
        </div>

        {/* Warning Message */}
        <div className="bg-red-950/50 border-2 border-red-500/50 rounded-xl p-6 max-w-md mx-auto">
          <p className="text-2xl font-bold text-red-400 mb-2 animate-pulse">
            ⚠️ Triggering Emergency Alert
          </p>
          <p className="text-red-300">
            Your location and medical info will be sent to all emergency contacts
          </p>
        </div>

        {/* Cancel Button */}
        <button
          onClick={handleCancel}
          className="px-12 py-5 bg-gray-800 hover:bg-gray-700 text-white rounded-xl text-2xl font-bold transition transform hover:scale-105 active:scale-95 shadow-xl border-2 border-gray-700"
        >
          <span className="flex items-center justify-center gap-3">
            <span className="text-3xl">✕</span>
            CANCEL
          </span>
        </button>
      </div>
    )
  }

  return (
    <div className="text-center space-y-6">
      {/* Main SOS Button */}
      <div className="relative inline-block">
        {/* Glow Effect */}
        <div className="absolute inset-0 bg-red-500/30 rounded-full blur-3xl"></div>
        
        {/* Button */}
        <button
          onClick={handleSOSClick}
          disabled={loading}
          className="relative group w-80 h-80 bg-gradient-to-br from-red-600 via-red-700 to-red-800 hover:from-red-700 hover:via-red-800 hover:to-red-900 disabled:from-gray-700 disabled:to-gray-600 rounded-full text-white transition transform hover:scale-105 active:scale-95 shadow-2xl shadow-red-500/50 border-8 border-red-500/30 hover:border-red-400/50 disabled:cursor-not-allowed"
        >
          <div className="flex flex-col items-center justify-center">
            {loading ? (
              <>
                <div className="animate-spin rounded-full h-20 w-20 border-4 border-white border-t-transparent mb-4"></div>
                <span className="text-2xl font-bold">Sending...</span>
              </>
            ) : (
              <>
                <span className="text-8xl font-black drop-shadow-2xl group-hover:scale-110 transition">
                  SOS
                </span>
                <span className="text-xl font-semibold mt-2 opacity-90">
                  Emergency Alert
                </span>
              </>
            )}
          </div>
        </button>
      </div>

      {/* Instruction Text */}
      <div className="max-w-md mx-auto">
        <p className="text-gray-400 text-lg">
          Press the button to trigger emergency alert
        </p>
        <p className="text-gray-500 text-sm mt-2">
          You'll have 10 seconds to cancel after pressing
        </p>
      </div>

      {/* Safety Info */}
      <div className="bg-violet-950/30 border border-violet-500/30 rounded-xl p-4 max-w-lg mx-auto">
        <p className="text-violet-300 text-sm">
          <span className="font-bold">🔒 Protected:</span> All 5 emergency contacts will receive your exact location, 
          blood group, and medical conditions via WhatsApp
        </p>
      </div>
    </div>
  )
}