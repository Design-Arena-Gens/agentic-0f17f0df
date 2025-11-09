'use client'

import { motion } from 'framer-motion'
import { ShoppingCart, TrendingUp, Zap } from 'lucide-react'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-6">
      <div className="max-w-6xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.h1
            className="text-6xl md:text-8xl font-bold mb-6 gradient-text"
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            The Secret of E-Commerce Nobel
          </motion.h1>

          <motion.p
            className="text-xl md:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            Unlock the hidden strategies of successful e-commerce entrepreneurs.
            Master the art of online selling and build your empire.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            <a
              href="#purchase"
              className="inline-block bg-gradient-to-r from-primary to-secondary px-12 py-4 rounded-full text-xl font-semibold hover:scale-105 transition-transform shadow-2xl"
            >
              Get Started Now - $297
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-24"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
        >
          {[
            { icon: ShoppingCart, title: 'E-Commerce Mastery', desc: 'Complete store setup guide' },
            { icon: TrendingUp, title: 'Growth Strategies', desc: 'Scale to 6 figures' },
            { icon: Zap, title: 'Fast Results', desc: 'See results in 30 days' },
          ].map((feature, i) => (
            <motion.div
              key={i}
              className="glass-morphism p-8 rounded-2xl"
              whileHover={{ scale: 1.05, y: -10 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              <feature.icon className="w-12 h-12 mx-auto mb-4 text-primary" />
              <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
              <p className="text-gray-400">{feature.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
