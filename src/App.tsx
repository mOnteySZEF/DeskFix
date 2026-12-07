import { useMemo, useState } from 'react'
import Layout from './components/Layout.tsx'
import RoomSelect from './pages/RoomSelect.tsx'
import RoomDetails from './pages/RoomDetails.tsx'
import { ROOMS } from './data/rooms.ts'
import { useReports } from './hooks/useReports.ts'

export default function App() {
  const { reports, addReport, updateStatus, removeReport } = useReports()
  const [selectedRoom, setSelectedRoom] = useState<number | null>(null)

  // Liczba otwartych (nierozwiązanych) zgłoszeń w każdej sali – pokazywana na kafelkach.
  const openCounts = useMemo(() => {
    const counts: Record<number, number> = {}
    for (const r of reports) {
      if (r.status !== 'rozwiazane') {
        counts[r.roomNumber] = (counts[r.roomNumber] ?? 0) + 1
      }
    }
    return counts
  }, [reports])

  return (
    <Layout onLogoClick={() => setSelectedRoom(null)}>
      {selectedRoom === null ? (
        <RoomSelect rooms={ROOMS} openCounts={openCounts} onSelect={setSelectedRoom} />
      ) : (
        <RoomDetails
          roomNumber={selectedRoom}
          reports={reports.filter((r) => r.roomNumber === selectedRoom)}
          onBack={() => setSelectedRoom(null)}
          onAdd={addReport}
          onStatusChange={updateStatus}
          onRemove={removeReport}
        />
      )}
    </Layout>
  )
}
