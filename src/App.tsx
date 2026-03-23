import React, { useState } from 'react'
import type { TabId } from './types'
import { CronjobsTab } from './components/CronjobsTab'
import { TodosTab } from './components/TodosTab'

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabId>('cronjobs')

  return (
    <div
      className="flex flex-col"
      style={{
        height: '100dvh',
        background: 'var(--tg-theme-bg-color, #1a1a2e)',
      }}
    >
      {/* Main content */}
      <div className="flex-1 overflow-hidden" style={{ paddingBottom: '64px' }}>
        {activeTab === 'cronjobs' && <CronjobsTab />}
        {activeTab === 'todos' && <TodosTab />}
      </div>

      {/* Bottom tab bar */}
      <div className="tab-bar">
        <div className="flex">
          <button
            onClick={() => setActiveTab('cronjobs')}
            className="flex-1 flex flex-col items-center justify-center py-2 transition-colors"
            style={{
              minHeight: '56px',
              color: activeTab === 'cronjobs'
                ? 'var(--tg-theme-button-color, #5b8dee)'
                : 'var(--tg-theme-hint-color, #8888aa)',
            }}
          >
            <span className="text-xl mb-0.5">🔄</span>
            <span className="text-xs font-medium">Cronjobs</span>
          </button>
          <button
            onClick={() => setActiveTab('todos')}
            className="flex-1 flex flex-col items-center justify-center py-2 transition-colors"
            style={{
              minHeight: '56px',
              color: activeTab === 'todos'
                ? 'var(--tg-theme-button-color, #5b8dee)'
                : 'var(--tg-theme-hint-color, #8888aa)',
            }}
          >
            <span className="text-xl mb-0.5">✅</span>
            <span className="text-xs font-medium">Todo's</span>
          </button>
        </div>
      </div>
    </div>
  )
}

export default App
