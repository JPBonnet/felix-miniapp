import type { Todo } from '../types'

export const INITIAL_TODOS: Todo[] = [
  // ChatPress
  {
    id: '1',
    title: 'ChatPress Stripe betalingen live zetten',
    category: 'ChatPress',
    priority: 'hoog',
    completed: false,
    createdAt: Date.now() - 86400000 * 3,
  },
  {
    id: '2',
    title: 'ChatPress onboarding flow testen met echte gebruiker',
    category: 'ChatPress',
    priority: 'hoog',
    completed: false,
    createdAt: Date.now() - 86400000 * 2,
  },
  {
    id: '3',
    title: 'ChatPress landing page SEO verbeteren',
    category: 'ChatPress',
    priority: 'medium',
    completed: false,
    createdAt: Date.now() - 86400000 * 1,
  },
  {
    id: '4',
    title: 'ChatPress pricing pagina afmaken',
    category: 'ChatPress',
    priority: 'medium',
    completed: true,
    createdAt: Date.now() - 86400000 * 5,
  },

  // Wtp
  {
    id: '5',
    title: 'Wtp Navigator: pensioen calculator bouwen',
    category: 'Wtp',
    priority: 'hoog',
    completed: false,
    createdAt: Date.now() - 86400000 * 4,
  },
  {
    id: '6',
    title: 'Wtp: klant demo inplannen voor mei',
    category: 'Wtp',
    priority: 'medium',
    completed: false,
    createdAt: Date.now() - 86400000 * 2,
  },

  // KLS
  {
    id: '7',
    title: 'KLS Great Brak River website content ontvangen',
    category: 'KLS',
    priority: 'medium',
    completed: false,
    createdAt: Date.now() - 86400000 * 6,
  },
  {
    id: '8',
    title: 'KLS contactformulier en hosting regelen',
    category: 'KLS',
    priority: 'laag',
    completed: false,
    createdAt: Date.now() - 86400000 * 3,
  },

  // Persoonlijk
  {
    id: '9',
    title: 'Baby kamer afmaken voor mei',
    category: 'Persoonlijk',
    priority: 'hoog',
    completed: false,
    createdAt: Date.now() - 86400000 * 7,
  },
  {
    id: '10',
    title: 'SA staatsburgerschap documenten verzamelen',
    category: 'Persoonlijk',
    priority: 'medium',
    completed: false,
    createdAt: Date.now() - 86400000 * 2,
  },
  {
    id: '11',
    title: 'Zwangerschapscursus inschrijving',
    category: 'Persoonlijk',
    priority: 'laag',
    completed: true,
    createdAt: Date.now() - 86400000 * 10,
  },
]

export const TODO_CATEGORIES = ['ChatPress', 'Wtp', 'KLS', 'Werkspot', 'Persoonlijk'] as const
export const PRIORITY_CONFIG = {
  hoog: { label: '🔴 Hoog', color: 'text-red-400', bg: 'bg-red-900/30' },
  medium: { label: '🟡 Medium', color: 'text-yellow-400', bg: 'bg-yellow-900/30' },
  laag: { label: '🟢 Laag', color: 'text-green-400', bg: 'bg-green-900/30' },
}
