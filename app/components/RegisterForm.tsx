// src/components/RegisterForm.tsx
'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import toast from 'react-hot-toast'

const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-']

export default function RegisterForm() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [contacts, setContacts] = useState<string[]>([''])
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    emergencyContact1: '',
    emergencyContact2: '',
    emergencyContact3: '',
    emergencyContact4: '',
    emergencyContact5: '',
    medicalConditions: '',
    bloodGroup: 'O+'
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleContactChange = (index: number, value: string) => {
    const newContacts = [...contacts]
    newContacts[index] = value
    setContacts(newContacts)
    
    setFormData({
      ...formData,
      [`emergencyContact${index + 1}`]: value
    })
  }

  const addContact = () => {
    if (contacts.length < 5) {
      setContacts([...contacts, ''])
    }
  }

  const removeContact = (index: number) => {
    if (contacts.length > 1) {
      const newContacts = contacts.filter((_, i) => i !== index)
      setContacts(newContacts)
      
      const updatedData = { ...formData }
      newContacts.forEach((contact, i) => {
        updatedData[`emergencyContact${i + 1}` as keyof typeof formData] = contact
      })
      for (let i = newContacts.length + 1; i <= 5; i++) {
        updatedData[`emergencyContact${i}` as keyof typeof formData] = ''
      }
      setFormData(updatedData)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (contacts.length < 5) {
      toast.error('Please add all 5 emergency contacts')
      return
    }
    
    setLoading(true)

    try {
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Registration failed')
      }

      toast.success('Registration successful!')
      router.push('/dashboard')
    } catch (error: any) {
      toast.error(error.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="bg-gradient-to-br from-gray-900 to-gray-800 p-6 rounded-xl border border-violet-500/20">
        <h3 className="text-lg font-semibold text-violet-400 mb-4 flex items-center gap-2">
          <span className="text-2xl">👤</span> Personal Information
        </h3>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2 text-gray-300">Full Name</label>
            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:ring-2 focus:ring-violet-500 focus:border-transparent outline-none text-white placeholder-gray-500 transition"
              placeholder="Enter your full name"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2 text-gray-300">Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:ring-2 focus:ring-violet-500 focus:border-transparent outline-none text-white placeholder-gray-500 transition"
              placeholder="your@email.com"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2 text-gray-300">Password</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
              minLength={8}
              className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:ring-2 focus:ring-violet-500 focus:border-transparent outline-none text-white placeholder-gray-500 transition"
              placeholder="Minimum 8 characters"
            />
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-br from-gray-900 to-gray-800 p-6 rounded-xl border border-violet-500/20">
        <h3 className="text-lg font-semibold text-violet-400 mb-4 flex items-center gap-2">
          <span className="text-2xl">🩺</span> Medical Information
        </h3>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2 text-gray-300">Blood Group</label>
            <select
              name="bloodGroup"
              value={formData.bloodGroup}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:ring-2 focus:ring-violet-500 focus:border-transparent outline-none text-white transition cursor-pointer"
            >
              {BLOOD_GROUPS.map(group => (
                <option key={group} value={group} className="bg-gray-800">{group}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2 text-gray-300">Medical Conditions (Optional)</label>
            <textarea
              name="medicalConditions"
              value={formData.medicalConditions}
              onChange={handleChange}
              rows={3}
              className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:ring-2 focus:ring-violet-500 focus:border-transparent outline-none text-white placeholder-gray-500 transition resize-none"
              placeholder="e.g., Diabetes, Hypertension, Allergies"
            />
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-br from-gray-900 to-gray-800 p-6 rounded-xl border border-violet-500/20">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold text-violet-400 flex items-center gap-2">
            <span className="text-2xl">📧</span> Emergency Contacts ({contacts.length}/5)
          </h3>
          {contacts.length < 5 && (
            <button
              type="button"
              onClick={addContact}
              className="px-4 py-2 bg-violet-600 hover:bg-violet-700 text-white rounded-lg text-sm font-medium transition flex items-center gap-2"
            >
              <span className="text-lg">+</span> Add Contact
            </button>
          )}
        </div>
        
        <p className="text-xs text-gray-400 mb-4">Enter email addresses of your emergency contacts</p>
        
        <div className="space-y-3">
          {contacts.map((contact, index) => (
            <div key={index} className="flex gap-2">
              <div className="flex-1">
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-violet-400 font-semibold">
                    {index + 1}.
                  </span>
                  <input
                    type="email"
                    value={contact}
                    onChange={(e) => handleContactChange(index, e.target.value)}
                    required
                    placeholder={`contact${index + 1}@example.com`}
                    className="w-full pl-10 pr-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:ring-2 focus:ring-violet-500 focus:border-transparent outline-none text-white placeholder-gray-500 transition"
                  />
                </div>
              </div>
              {contacts.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeContact(index)}
                  className="px-4 py-3 bg-red-600/20 hover:bg-red-600/30 text-red-400 rounded-lg transition border border-red-500/30"
                >
                  ✕
                </button>
              )}
            </div>
          ))}
        </div>

        {contacts.length < 5 && (
          <div className="mt-4 p-3 bg-violet-500/10 border border-violet-500/30 rounded-lg">
            <p className="text-sm text-violet-300">
              ⚠️ You need to add {5 - contacts.length} more contact{5 - contacts.length > 1 ? 's' : ''} to complete registration
            </p>
          </div>
        )}
      </div>

      <button
        type="submit"
        disabled={loading || contacts.length < 5}
        className="w-full bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-700 hover:to-purple-700 disabled:from-gray-700 disabled:to-gray-600 text-white py-4 rounded-xl font-bold text-lg transition transform hover:scale-[1.02] active:scale-[0.98] shadow-lg disabled:cursor-not-allowed"
      >
        {loading ? 'Registering...' : contacts.length < 5 ? `Add ${5 - contacts.length} More Contact${5 - contacts.length > 1 ? 's' : ''}` : 'Create Account'}
      </button>
    </form>
  )
}