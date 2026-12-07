import { useEffect, useState } from 'react'
import type { NewReport, Report, Status } from '../types.ts'

const STORAGE_KEY = 'deskfix.reports'

function loadReports(): Report[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? (JSON.parse(raw) as Report[]) : []
  } catch {
    return []
  }
}

/**
 * Zgłoszenia trzymane w localStorage przeglądarki.
 * To tymczasowe rozwiązanie, dopóki nie powstanie backend z bazą danych.
 */
export function useReports() {
  const [reports, setReports] = useState<Report[]>(loadReports)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(reports))
  }, [reports])

  function addReport(data: NewReport) {
    const report: Report = {
      ...data,
      id: crypto.randomUUID(),
      status: 'nowe',
      createdAt: new Date().toISOString(),
    }
    setReports((prev) => [report, ...prev])
  }

  function updateStatus(id: string, status: Status) {
    setReports((prev) => prev.map((r) => (r.id === id ? { ...r, status } : r)))
  }

  function removeReport(id: string) {
    setReports((prev) => prev.filter((r) => r.id !== id))
  }

  return { reports, addReport, updateStatus, removeReport }
}
