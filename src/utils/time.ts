export function relativeTime(ms: number | undefined): string {
  if (!ms) return 'Nooit'
  const now = Date.now()
  const diff = ms - now
  const absDiff = Math.abs(diff)

  const minutes = Math.floor(absDiff / 60000)
  const hours = Math.floor(absDiff / 3600000)
  const days = Math.floor(absDiff / 86400000)

  if (diff > 0) {
    // Future
    if (minutes < 1) return 'Zo dadelijk'
    if (minutes < 60) return `Over ${minutes} min`
    if (hours < 24) return `Over ${hours} uur`
    if (days === 1) return 'Morgen'
    if (days < 7) return `Over ${days} dagen`
    if (days < 30) return `Over ${Math.floor(days / 7)} weken`
    return `Over ${Math.floor(days / 30)} maanden`
  } else {
    // Past
    if (minutes < 1) return 'Zojuist'
    if (minutes < 60) return `${minutes} min geleden`
    if (hours < 24) return `${hours} uur geleden`
    if (days === 1) return 'Gisteren'
    if (days < 7) return `${days} dagen geleden`
    if (days < 30) return `${Math.floor(days / 7)} weken geleden`
    return `${Math.floor(days / 30)} maanden geleden`
  }
}

export function formatSchedule(expr: string, human: string): string {
  return human || expr
}
