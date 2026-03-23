import React from 'react'
import type { JobStatus } from '../types'

interface StatusBadgeProps {
  status: JobStatus
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status }) => {
  if (status === 'ok') {
    return (
      <span className="badge-ok inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-green-900/40 text-green-400">
        ✅ OK
      </span>
    )
  }
  if (status === 'error') {
    return (
      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-red-900/40 text-red-400">
        ❌ Fout
      </span>
    )
  }
  return (
    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-gray-700/60 text-gray-400">
      ⏳ Nog niet
    </span>
  )
}
