import React, { useState, useEffect } from 'react'
import type { Todo, TodoCategory, TodoPriority } from '../types'
import { INITIAL_TODOS, TODO_CATEGORIES, PRIORITY_CONFIG } from '../data/todos'

const STORAGE_KEY = 'felix-todos'

function loadTodos(): Todo[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) return JSON.parse(stored)
  } catch {}
  return INITIAL_TODOS
}

function saveTodos(todos: Todo[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos))
  } catch {}
}

export const TodosTab: React.FC = () => {
  const [todos, setTodos] = useState<Todo[]>(loadTodos)
  const [filter, setFilter] = useState<'Alles' | TodoCategory>('Alles')
  const [showAdd, setShowAdd] = useState(false)
  const [newTitle, setNewTitle] = useState('')
  const [newCategory, setNewCategory] = useState<TodoCategory>('ChatPress')
  const [newPriority, setNewPriority] = useState<TodoPriority>('medium')

  useEffect(() => {
    saveTodos(todos)
  }, [todos])

  const filtered = todos.filter(t =>
    filter === 'Alles' || t.category === filter
  ).sort((a, b) => {
    // Sort: incomplete first, then by priority
    if (a.completed !== b.completed) return a.completed ? 1 : -1
    const order = { hoog: 0, medium: 1, laag: 2 }
    return order[a.priority] - order[b.priority]
  })

  const handleToggle = (id: string) => {
    setTodos(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t))
  }

  const handleDelete = (id: string) => {
    setTodos(prev => prev.filter(t => t.id !== id))
  }

  const handleAdd = () => {
    if (!newTitle.trim()) return
    const todo: Todo = {
      id: Date.now().toString(),
      title: newTitle.trim(),
      category: newCategory,
      priority: newPriority,
      completed: false,
      createdAt: Date.now(),
    }
    setTodos(prev => [todo, ...prev])
    setNewTitle('')
    setShowAdd(false)
  }

  const remaining = todos.filter(t => !t.completed).length

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="px-4 pt-4 pb-2 flex-shrink-0">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-lg font-semibold text-white">Todo's</h1>
            <p className="text-xs text-gray-400 mt-0.5">{remaining} openstaand</p>
          </div>
          <button
            onClick={() => setShowAdd(!showAdd)}
            className="w-10 h-10 rounded-full bg-blue-600 text-white text-xl flex items-center justify-center
              active:bg-blue-700 transition-colors shadow-lg"
          >
            {showAdd ? '✕' : '+'}
          </button>
        </div>

        {/* Add form */}
        {showAdd && (
          <div className="mt-3 card">
            <input
              type="text"
              placeholder="Nieuwe taak..."
              value={newTitle}
              onChange={e => setNewTitle(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleAdd()}
              className="w-full bg-transparent text-white placeholder-gray-500 text-sm outline-none border-b border-gray-600 pb-2 mb-3"
              autoFocus
            />
            <div className="flex gap-2 mb-3 flex-wrap">
              {TODO_CATEGORIES.map(cat => (
                <button
                  key={cat}
                  onClick={() => setNewCategory(cat)}
                  className={`px-2.5 py-1 rounded-full text-xs font-medium transition-colors ${
                    newCategory === cat
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-700 text-gray-300'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <div className="flex gap-2 mb-3">
              {(['hoog', 'medium', 'laag'] as TodoPriority[]).map(p => (
                <button
                  key={p}
                  onClick={() => setNewPriority(p)}
                  className={`flex-1 py-1 rounded-lg text-xs font-medium transition-colors ${
                    newPriority === p
                      ? `${PRIORITY_CONFIG[p].bg} ${PRIORITY_CONFIG[p].color} border border-current`
                      : 'bg-gray-700 text-gray-400'
                  }`}
                >
                  {PRIORITY_CONFIG[p].label}
                </button>
              ))}
            </div>
            <button
              onClick={handleAdd}
              disabled={!newTitle.trim()}
              className="w-full py-2 rounded-lg bg-blue-600 text-white text-sm font-medium
                active:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              Toevoegen
            </button>
          </div>
        )}

        {/* Filter tabs */}
        <div className="flex gap-1.5 mt-3 overflow-x-auto pb-1 scroll-container" style={{ flexShrink: 0 }}>
          {(['Alles', ...TODO_CATEGORIES] as const).map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat as typeof filter)}
              className={`flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                filter === cat
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-800 text-gray-400'
              }`}
              style={{ minHeight: '32px' }}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Todo list */}
      <div className="flex-1 overflow-y-auto px-4 pb-4 scroll-container">
        {filtered.length === 0 && (
          <div className="text-center py-12 text-gray-500">
            <div className="text-4xl mb-2">✅</div>
            <p className="text-sm">Geen taken in deze categorie</p>
          </div>
        )}
        {filtered.map(todo => (
          <div
            key={todo.id}
            className={`card flex items-start gap-3 ${todo.completed ? 'todo-completed' : ''}`}
          >
            {/* Checkbox */}
            <button
              onClick={() => handleToggle(todo.id)}
              className="mt-0.5 w-5 h-5 rounded-full border-2 flex-shrink-0 transition-colors"
              style={{
                borderColor: todo.completed ? '#22c55e' : '#4b5563',
                backgroundColor: todo.completed ? '#22c55e' : 'transparent',
                minWidth: '20px',
                minHeight: '20px',
              }}
            >
              {todo.completed && (
                <svg viewBox="0 0 12 12" className="w-3 h-3 mx-auto" fill="none">
                  <path d="M2 6l3 3 5-5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              )}
            </button>

            {/* Content */}
            <div className="flex-1 min-w-0">
              <p className={`text-sm ${todo.completed ? 'line-through text-gray-500' : 'text-white'}`}>
                {todo.title}
              </p>
              <div className="flex items-center gap-1.5 mt-1 flex-wrap">
                <span className="text-xs text-gray-500">{todo.category}</span>
                <span className="text-gray-600">·</span>
                <span className={`text-xs px-1.5 py-0.5 rounded-full ${PRIORITY_CONFIG[todo.priority].bg} ${PRIORITY_CONFIG[todo.priority].color}`}>
                  {PRIORITY_CONFIG[todo.priority].label}
                </span>
              </div>
            </div>

            {/* Delete */}
            <button
              onClick={() => handleDelete(todo.id)}
              className="text-gray-600 hover:text-red-400 active:text-red-300 transition-colors flex-shrink-0 p-1"
              style={{ minWidth: '32px', minHeight: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
            >
              🗑️
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
