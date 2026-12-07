import { PRIORITY_LABELS, STATUS_LABELS } from '../data/rooms.ts'
import type { Report, Status } from '../types.ts'
import './ReportList.css'

interface ReportListProps {
  reports: Report[]
  onStatusChange: (id: string, status: Status) => void
  onRemove: (id: string) => void
}

const dateFormat = new Intl.DateTimeFormat('pl-PL', {
  day: '2-digit',
  month: '2-digit',
  year: 'numeric',
  hour: '2-digit',
  minute: '2-digit',
})

export default function ReportList({ reports, onStatusChange, onRemove }: ReportListProps) {
  if (reports.length === 0) {
    return <p className="report-list__empty">Brak zgłoszeń dla tej sali. Wszystko działa 🎉</p>
  }

  return (
    <ul className="report-list">
      {reports.map((report) => (
        <li key={report.id} className={`report status--${report.status}`}>
          <div className="report__head">
            <span className="report__equipment">
              {report.equipment}
              {report.workstation !== undefined && (
                <span className="report__workstation"> · stanowisko {report.workstation}</span>
              )}
            </span>
            <span className={`report__priority priority--${report.priority}`}>
              {PRIORITY_LABELS[report.priority]}
            </span>
          </div>

          <p className="report__description">{report.description}</p>

          <div className="report__foot">
            <time className="report__date" dateTime={report.createdAt}>
              {dateFormat.format(new Date(report.createdAt))}
            </time>
            <div className="report__actions">
              <select
                className="report__status"
                value={report.status}
                onChange={(e) => onStatusChange(report.id, e.target.value as Status)}
                aria-label="Status zgłoszenia"
              >
                {(Object.keys(STATUS_LABELS) as Status[]).map((s) => (
                  <option key={s} value={s}>
                    {STATUS_LABELS[s]}
                  </option>
                ))}
              </select>
              <button
                type="button"
                className="report__remove"
                onClick={() => onRemove(report.id)}
                aria-label="Usuń zgłoszenie"
                title="Usuń zgłoszenie"
              >
                ✕
              </button>
            </div>
          </div>
        </li>
      ))}
    </ul>
  )
}
