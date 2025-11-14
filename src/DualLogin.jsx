import { useState } from 'react'
import { motion } from 'framer-motion'
import { Button } from './components/ui/button'

export default function DualLogin() {
  const [role, setRole] = useState('owner') // 'owner' or 'supplier'
  const isOwner = role === 'owner'
  const accentColor = isOwner ? '#2563eb' : '#16a34a' // blue or green

  return (
    <div className="flex items-center justify-center h-screen bg-gradient-to-br from-gray-100 to-gray-200">
      <motion.div
        key={role}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8"
        style={{ borderTop: `6px solid ${accentColor}` }}
      >
        {/* Toggle Slider */}
        <div className="relative flex justify-between mb-8 w-64 mx-auto bg-gray-200 rounded-full p-1">
          <motion.div
            layout
            className="absolute top-1 left-1 h-8 w-1/2 rounded-full"
            animate={{ x: isOwner ? 0 : '100%' }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            style={{ backgroundColor: accentColor }}
          />
          <button
            onClick={() => setRole('owner')}
            className={`relative z-10 w-1/2 text-center font-semibold py-1 ${isOwner ? 'text-white' : 'text-gray-600'}`}
          >
            Owner
          </button>
          <button
            onClick={() => setRole('supplier')}
            className={`relative z-10 w-1/2 text-center font-semibold py-1 ${!isOwner ? 'text-white' : 'text-gray-600'}`}
          >
            Supplier
          </button>
        </div>

        <form className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-600">Email</label>
            <input
              type="email"
              className="w-full mt-1 p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-offset-1"
              style={{ borderColor: accentColor, outlineColor: accentColor }}
              placeholder="you@example.com"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-600">Password</label>
            <input
              type="password"
              className="w-full mt-1 p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-offset-1"
              style={{ borderColor: accentColor, outlineColor: accentColor }}
              placeholder="••••••••"
            />
          </div>
          <Button
            className="w-full text-white py-2 rounded-md"
            style={{ backgroundColor: accentColor }}
          >
            Login
          </Button>
        </form>

        <p className="text-center text-sm text-gray-500 mt-4 cursor-pointer hover:underline">
          Forgot Password?
        </p>
      </motion.div>
    </div>
  )
}
