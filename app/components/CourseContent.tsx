'use client'

import { motion } from 'framer-motion'
import { CheckCircle } from 'lucide-react'

const modules = [
  {
    title: 'Module 1: E-Commerce Foundations',
    lessons: [
      'Understanding the e-commerce landscape',
      'Choosing your niche and products',
      'Market research and competitor analysis',
      'Setting up your business legally',
    ],
  },
  {
    title: 'Module 2: Store Setup & Design',
    lessons: [
      'Platform selection (Shopify, WooCommerce, etc.)',
      'Store design principles',
      'Product photography and descriptions',
      'Payment gateway integration',
    ],
  },
  {
    title: 'Module 3: Marketing & Traffic',
    lessons: [
      'Facebook and Instagram advertising',
      'Google Ads and SEO strategies',
      'Influencer marketing tactics',
      'Email marketing automation',
    ],
  },
  {
    title: 'Module 4: Scaling & Optimization',
    lessons: [
      'Conversion rate optimization',
      'Advanced analytics and tracking',
      'Scaling profitable campaigns',
      'Building a team and outsourcing',
    ],
  },
  {
    title: 'Module 5: The Nobel Secrets',
    lessons: [
      'Secret supplier networks',
      'Hidden traffic sources',
      'Advanced profit maximization',
      'Exclusive case studies',
    ],
  },
]

export default function CourseContent() {
  return (
    <section className="py-24 px-6 relative">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          className="text-5xl font-bold text-center mb-16 gradient-text"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          What You'll Learn
        </motion.h2>

        <div className="space-y-8">
          {modules.map((module, i) => (
            <motion.div
              key={i}
              className="glass-morphism p-8 rounded-2xl"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ scale: 1.02 }}
            >
              <h3 className="text-2xl font-bold mb-6 text-primary">{module.title}</h3>
              <ul className="space-y-3">
                {module.lessons.map((lesson, j) => (
                  <li key={j} className="flex items-start gap-3">
                    <CheckCircle className="w-6 h-6 text-secondary flex-shrink-0 mt-1" />
                    <span className="text-gray-300">{lesson}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
