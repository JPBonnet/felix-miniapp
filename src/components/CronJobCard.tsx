import React from 'react'
import type { CronJob } from '../types'
import { StatusBadge } from './StatusBadge'
import { relativeTime } from '../utils/time'

interface CronJobCardProps {
  job: CronJob
  onToggle: (id: string, enabled: boolean) => void
  onRun: (id: string) => void
  isRunning: boolean
}

export const CronJobCard: React.FC<CronJobCardProps> = ({ job, onToggle, onRun, isRunning }) => {
  return (
    <div className="card mb-2">
      <div className="flex items-start justify-between gap-2">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="font-medium text-sm text-white truncate">{job.name}</span>
            <StatusBadge status={job.lastRunStatus} />
          </div>
          <p className="text-xs text-gray-400 mt-0.5 line-clamp-1">{job.description}</p>
        </div>

        {/* Toggle */}
        <label className="toggle-switch mt-0.5" style={{ minWidth: '44px' }}>
          <input
            type="checkbox"
            checked={job.enabled}
            onChange={(e) => onToggle(job.id, e.target.checked)}
          />
          <span className="toggle-slider" />
        </label>
      </div>

      {/* Error message */}
      {job.lastError && (
        <div className="mt-2 px-2 py-1 rounded bg-red-900/20 border border-red-800/30">
          <p className="text-xs text-red-400">⚠️ {job.lastError}</p>
        </div>
      )}

      {/* Schedule + times */}
      <div className="mt-2 grid grid-cols-3 gap-1 text-xs text-gray-400">
        <div>
          <div className="text-gray-500 text-[10px] uppercase tracking-wide">Schema</div>
          <div className="text-gray-300">{job.scheduleHuman}</div>
        </div>
        <div>
          <div className="text-gray-500 text-[10px] uppercase tracking-wide">Laatste run</div>
          <div className="text-gray-300">{relativeTime(job.lastRunAtMs)}</div>
        </div>
        <div>
          <div className="text-gray-500 text-[10px] uppercase tracking-wide">Volgende run</div>
          <div className="text-gray-300">{relativeTime(job.nextRunAtMs)}</div>
        </div>
      </div>

      {/* Run button */}
      <button
        onClick={() => onRun(job.id)}
        disabled={isRunning}
        className="mt-2 w-full flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg text-xs font-medium
          bg-blue-900/30 text-blue-300 border border-blue-800/30
          active:bg-blue-900/60 disabled:opacity-50 disabled:cursor-not-allowed
          transition-colors duration-150"
        style={{ minHeight: '36px' }}
      >
        {isRunning ? (
          <>⏳ Bezig...</>
        ) : (
          <>▶️ Nu uitvoeren</>
        )}
      </button>
    </div>
  )
}
