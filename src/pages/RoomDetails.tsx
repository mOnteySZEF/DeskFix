import ReportForm from '../components/ReportForm.tsx'
import ReportList from '../components/ReportList.tsx'
import type { NewReport, Report, Status } from '../types.ts'
import './RoomDetails.css'

interface RoomDetailsProps {
  roomNumber: number
  reports: Report[]
  onBack: () => void
  onAdd: (report: NewReport) => void
  onStatusChange: (id: string, status: Status) => void
  onRemove: (id: string) => void
}

export default function RoomDetails({
  roomNumber,
  reports,
  onBack,
  onAdd,
  onStatusChange,
  onRemove,
}: RoomDetailsProps) {
  return (
    <section className="room-details">
      <div className="room-details__top">
        <button type="button" className="room-details__back" onClick={onBack}>
          ← Wróć do sal
        </button>
        <h1 className="room-details__title">
          Sala nr <strong>{roomNumber}</strong>
        </h1>
      </div>

      <div className="room-details__columns">
        <div className="panel">
          <h2 className="panel__title">Zgłoś usterkę</h2>
          <ReportForm roomNumber={roomNumber} onSubmit={onAdd} />
        </div>
        <div className="panel">
          <h2 className="panel__title">
            Zgłoszenia <span className="panel__count">{reports.length}</span>
          </h2>
          <ReportList reports={reports} onStatusChange={onStatusChange} onRemove={onRemove} />
        </div>
      </div>
    </section>
  )
}
