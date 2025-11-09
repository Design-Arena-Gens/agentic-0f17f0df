'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { useRouter } from 'next/navigation'
import { useStore } from '../store/useStore'
import { CreditCard, Lock } from 'lucide-react'

export default function PurchaseForm() {
  const router = useRouter()
  const addPurchase = useStore((state) => state.addPurchase)

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    card: '',
    expiry: '',
    cvv: '',
  })

  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 2000))

    const purchase = {
      id: Math.random().toString(36).substr(2, 9),
      email: formData.email,
      name: formData.name,
      date: new Date().toISOString(),
      amount: 297,
      status: 'completed',
    }

    addPurchase(purchase)
    setLoading(false)
    router.push('/thankyou')
  }

  return (
    <section id="purchase" className="py-24 px-6 relative">
      <div className="max-w-4xl mx-auto">
        <motion.div
          className="glass-morphism p-12 rounded-3xl"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold text-center mb-4 gradient-text">
            Start Your E-Commerce Journey
          </h2>
          <p className="text-center text-gray-400 mb-8">
            One-time payment of $297 • Lifetime access • 30-day money-back guarantee
          </p>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-semibold mb-2">Full Name</label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 focus:border-primary focus:outline-none"
                placeholder="John Doe"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">Email Address</label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 focus:border-primary focus:outline-none"
                placeholder="john@example.com"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2 flex items-center gap-2">
                <CreditCard className="w-4 h-4" />
                Card Number
              </label>
              <input
                type="text"
                required
                value={formData.card}
                onChange={(e) => setFormData({ ...formData, card: e.target.value })}
                className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 focus:border-primary focus:outline-none"
                placeholder="4242 4242 4242 4242"
                maxLength={19}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold mb-2">Expiry Date</label>
                <input
                  type="text"
                  required
                  value={formData.expiry}
                  onChange={(e) => setFormData({ ...formData, expiry: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 focus:border-primary focus:outline-none"
                  placeholder="MM/YY"
                  maxLength={5}
                />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2">CVV</label>
                <input
                  type="text"
                  required
                  value={formData.cvv}
                  onChange={(e) => setFormData({ ...formData, cvv: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 focus:border-primary focus:outline-none"
                  placeholder="123"
                  maxLength={4}
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-primary to-secondary py-4 rounded-lg text-lg font-semibold hover:scale-105 transition-transform disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {loading ? (
                'Processing...'
              ) : (
                <>
                  <Lock className="w-5 h-5" />
                  Complete Purchase - $297
                </>
              )}
            </button>

            <p className="text-center text-sm text-gray-400">
              🔒 Secure payment • Your information is encrypted and safe
            </p>
          </form>
        </motion.div>
      </div>
    </section>
  )
}
