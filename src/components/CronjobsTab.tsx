import React, { useState } from 'react'
import type { CronJob } from '../types'
import { MOCK_CRON_JOBS, CATEGORIES } from '../data/cronJobs'
import { CronJobCard } from './CronJobCard'

export const CronjobsTab: React.FC = () => {
  const [jobs, setJobs] = useState<CronJob[]>(MOCK_CRON_JOBS)
  const [runningJobs, setRunningJobs] = useState<Set<string>>(new Set())
  const [toast, setToast] = useState<string | null>(null)

  const showToast = (msg: string) => {
    setToast(msg)
    setTimeout(() => setToast(null), 2500)
  }

  const handleToggle = (id: string, enabled: boolean) => {
    setJobs(prev => prev.map(j => j.id === id ? { ...j, enabled } : j))
    showToast(enabled ? '✅ Job ingeschakeld' : '⏸️ Job uitgeschakeld')
    // TODO: PATCH http://localhost:18789/api/cron/jobs/{id} with { enabled }
  }

  const handleRun = async (id: string) => {
    setRunningJobs(prev => new Set(prev).add(id))
    showToast('▶️ Job gestart...')
    // TODO: POST http://localhost:18789/api/cron/jobs/{id}/run
    await new Promise(r => setTimeout(r, 1500))
    setRunningJobs(prev => {
      const next = new Set(prev)
      next.delete(id)
      return next
    })
    showToast('✅ Job uitgevoerd!')
  }

  const groupedJobs = Object.entries(CATEGORIES).map(([key, cat]) => ({
    key,
    ...cat,
    jobs: jobs.filter(j => j.category === key),
  })).filter(g => g.jobs.length > 0)

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="px-4 pt-4 pb-2 flex-shrink-0">
        <h1 className="text-lg font-semibold text-white">Cronjobs</h1>
        <p className="text-xs text-gray-400 mt-0.5">
          {jobs.filter(j => j.enabled).length} actief · {jobs.filter(j => j.lastRunStatus === 'error').length} fouten
        </p>
      </div>

      {/* Job list */}
      <div className="flex-1 overflow-y-auto px-4 pb-4 scroll-container">
        {groupedJobs.map(group => (
          <div key={group.key} className="mb-4">
            <div className="flex items-center gap-2 mb-2 sticky top-0 py-1" style={{ background: 'var(--tg-theme-bg-color, #1a1a2e)' }}>
              <span className="text-base">{group.emoji}</span>
              <span className="text-sm font-semibold text-gray-300">{group.label}</span>
              <span className="text-xs text-gray-500">({group.jobs.length})</span>
            </div>
            {group.jobs.map(job => (
              <CronJobCard
                key={job.id}
                job={job}
                onToggle={handleToggle}
                onRun={handleRun}
                isRunning={runningJobs.has(job.id)}
              />
            ))}
          </div>
        ))}

        {/* API note */}
        <div className="mt-2 p-3 rounded-lg bg-blue-900/10 border border-blue-800/20">
          <p className="text-xs text-blue-400">
            💡 <strong>Live data:</strong> Verbind met{' '}
            <code className="text-blue-300">localhost:18789/api/cron/jobs</code>
            {' '}voor echte data. Pas <code>src/data/cronJobs.ts</code> aan.
          </p>
        </div>
      </div>

      {/* Toast */}
      {toast && (
        <div className="fixed bottom-20 left-1/2 -translate-x-1/2 z-50
          bg-gray-800 text-white text-sm px-4 py-2 rounded-full shadow-lg
          border border-gray-700 whitespace-nowrap">
          {toast}
        </div>
      )}
    </div>
  )
}
