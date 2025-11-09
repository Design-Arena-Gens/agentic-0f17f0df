import { create } from 'zustand'

interface Purchase {
  id: string
  email: string
  name: string
  date: string
  amount: number
  status: string
}

interface StoreState {
  purchases: Purchase[]
  isAdmin: boolean
  adminPassword: string
  addPurchase: (purchase: Purchase) => void
  setAdmin: (value: boolean) => void
  checkAdminPassword: (password: string) => boolean
}

export const useStore = create<StoreState>((set, get) => ({
  purchases: [],
  isAdmin: false,
  adminPassword: 'admin123nobel',

  addPurchase: (purchase) => set((state) => ({
    purchases: [...state.purchases, purchase]
  })),

  setAdmin: (value) => set({ isAdmin: value }),

  checkAdminPassword: (password) => {
    const { adminPassword } = get()
    return password === adminPassword
  },
}))
