'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useStore } from '../store/useStore'
import { Lock, Users, DollarSign, TrendingUp, Eye, EyeOff } from 'lucide-react'
import Link from 'next/link'

export default function AdminPanel() {
  const { purchases, isAdmin, setAdmin, checkAdminPassword } = useStore()
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [showPassword, setShowPassword] = useState(false)

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    if (checkAdminPassword(password)) {
      setAdmin(true)
      setError('')
    } else {
      setError('Invalid password')
    }
  }

  const totalRevenue = purchases.reduce((sum, p) => sum + p.amount, 0)
  const completedPurchases = purchases.filter(p => p.status === 'completed').length

  if (!isAdmin) {
    return (
      <div className="min-h-screen flex items-center justify-center px-6 bg-dark">
        <motion.div
          className="glass-morphism p-12 rounded-3xl max-w-md w-full"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          <div className="text-center mb-8">
            <Lock className="w-16 h-16 mx-auto mb-4 text-primary" />
            <h1 className="text-3xl font-bold gradient-text">Admin Panel</h1>
            <p className="text-gray-400 mt-2">Enter password to access dashboard</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-sm font-semibold mb-2">Password</label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 focus:border-primary focus:outline-none pr-12"
                  placeholder="Enter admin password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
              {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-primary to-secondary py-3 rounded-lg font-semibold hover:scale-105 transition-transform"
            >
              Login
            </button>

            <p className="text-center text-sm text-gray-400">
              Demo password: <code className="bg-white/10 px-2 py-1 rounded">admin123nobel</code>
            </p>
          </form>

          <Link
            href="/"
            className="block text-center mt-6 text-gray-400 hover:text-white transition-colors"
          >
            ← Back to Home
          </Link>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-dark p-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-12">
          <h1 className="text-4xl font-bold gradient-text">Admin Dashboard</h1>
          <div className="flex gap-4">
            <Link
              href="/"
              className="px-6 py-2 bg-white/10 rounded-lg hover:bg-white/20 transition-colors"
            >
              View Site
            </Link>
            <button
              onClick={() => setAdmin(false)}
              className="px-6 py-2 bg-red-500/20 text-red-400 rounded-lg hover:bg-red-500/30 transition-colors"
            >
              Logout
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <motion.div
            className="glass-morphism p-6 rounded-2xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-gray-400">Total Revenue</h3>
              <DollarSign className="w-8 h-8 text-green-500" />
            </div>
            <p className="text-4xl font-bold">${totalRevenue.toLocaleString()}</p>
          </motion.div>

          <motion.div
            className="glass-morphism p-6 rounded-2xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-gray-400">Total Sales</h3>
              <Users className="w-8 h-8 text-blue-500" />
            </div>
            <p className="text-4xl font-bold">{purchases.length}</p>
          </motion.div>

          <motion.div
            className="glass-morphism p-6 rounded-2xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-gray-400">Completed</h3>
              <TrendingUp className="w-8 h-8 text-purple-500" />
            </div>
            <p className="text-4xl font-bold">{completedPurchases}</p>
          </motion.div>
        </div>

        <motion.div
          className="glass-morphism p-8 rounded-2xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <h2 className="text-2xl font-bold mb-6">Recent Purchases</h2>

          {purchases.length === 0 ? (
            <p className="text-gray-400 text-center py-12">No purchases yet</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-white/10">
                    <th className="text-left py-4 px-4">Order ID</th>
                    <th className="text-left py-4 px-4">Name</th>
                    <th className="text-left py-4 px-4">Email</th>
                    <th className="text-left py-4 px-4">Date</th>
                    <th className="text-left py-4 px-4">Amount</th>
                    <th className="text-left py-4 px-4">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {purchases.map((purchase, i) => (
                    <motion.tr
                      key={purchase.id}
                      className="border-b border-white/5 hover:bg-white/5"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05 }}
                    >
                      <td className="py-4 px-4 font-mono text-sm">{purchase.id}</td>
                      <td className="py-4 px-4">{purchase.name}</td>
                      <td className="py-4 px-4 text-gray-400">{purchase.email}</td>
                      <td className="py-4 px-4 text-gray-400">
                        {new Date(purchase.date).toLocaleDateString()}
                      </td>
                      <td className="py-4 px-4 font-semibold text-green-400">
                        ${purchase.amount}
                      </td>
                      <td className="py-4 px-4">
                        <span className="px-3 py-1 bg-green-500/20 text-green-400 rounded-full text-sm">
                          {purchase.status}
                        </span>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  )
}
