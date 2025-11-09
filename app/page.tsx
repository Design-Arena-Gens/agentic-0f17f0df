'use client'

import dynamic from 'next/dynamic'
import Hero from './components/Hero'
import CourseContent from './components/CourseContent'
import PurchaseForm from './components/PurchaseForm'
import Link from 'next/link'

const Scene3D = dynamic(() => import('./components/Scene3D'), {
  ssr: false,
})

export default function Home() {
  return (
    <main>
      <Scene3D />

      <nav className="fixed top-0 left-0 right-0 z-50 glass-morphism">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold gradient-text">Nobel E-Commerce</h1>
          <div className="flex gap-6">
            <a href="#purchase" className="hover:text-primary transition-colors">
              Purchase
            </a>
            <Link href="/admin" className="hover:text-primary transition-colors">
              Admin
            </Link>
          </div>
        </div>
      </nav>

      <Hero />
      <CourseContent />
      <PurchaseForm />

      <footer className="py-12 text-center border-t border-white/10">
        <p className="text-gray-400">
          © 2024 The Secret of E-Commerce Nobel. All rights reserved.
        </p>
      </footer>
    </main>
  )
}
