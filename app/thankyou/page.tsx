'use client'

import { motion } from 'framer-motion'
import { CheckCircle, Download, Mail } from 'lucide-react'
import Link from 'next/link'
import dynamic from 'next/dynamic'

const Scene3D = dynamic(() => import('../components/Scene3D'), {
  ssr: false,
})

export default function ThankYou() {
  return (
    <main className="min-h-screen flex items-center justify-center px-6">
      <Scene3D />

      <motion.div
        className="max-w-2xl mx-auto text-center"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
        >
          <CheckCircle className="w-24 h-24 mx-auto mb-8 text-green-500" />
        </motion.div>

        <h1 className="text-5xl md:text-6xl font-bold mb-6 gradient-text">
          Welcome to the Nobel Family!
        </h1>

        <p className="text-xl text-gray-300 mb-12">
          Your purchase was successful. Get ready to unlock the secrets of e-commerce success!
        </p>

        <div className="glass-morphism p-8 rounded-2xl mb-8">
          <h2 className="text-2xl font-bold mb-6">What's Next?</h2>

          <div className="space-y-4 text-left">
            <div className="flex items-start gap-4">
              <Mail className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold mb-1">Check Your Email</h3>
                <p className="text-gray-400">
                  We've sent your course login credentials and access instructions
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Download className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold mb-1">Download Course Materials</h3>
                <p className="text-gray-400">
                  Access all modules, worksheets, and bonus resources
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="bg-gradient-to-r from-primary to-secondary px-8 py-3 rounded-lg font-semibold hover:scale-105 transition-transform">
            Access Course Dashboard
          </button>

          <Link
            href="/"
            className="bg-white/10 px-8 py-3 rounded-lg font-semibold hover:bg-white/20 transition-colors"
          >
            Return to Home
          </Link>
        </div>

        <motion.div
          className="mt-12 p-6 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-xl border border-primary/30"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <p className="text-lg">
            🎁 <strong>Exclusive Bonus:</strong> Join our private Discord community for direct mentorship and networking!
          </p>
        </motion.div>
      </motion.div>
    </main>
  )
}
