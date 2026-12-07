import RoomTile from '../components/RoomTile.tsx'
import type { Room } from '../types.ts'
import './RoomSelect.css'

interface RoomSelectProps {
  rooms: Room[]
  openCounts: Record<number, number>
  onSelect: (roomNumber: number) => void
}

export default function RoomSelect({ rooms, openCounts, onSelect }: RoomSelectProps) {
  return (
    <section className="room-select">
      <h1 className="room-select__title">Wybierz salę</h1>
      <div className="room-select__grid">
        {rooms.map((room) => (
          <RoomTile
            key={room.number}
            number={room.number}
            openCount={openCounts[room.number] ?? 0}
            onClick={() => onSelect(room.number)}
          />
        ))}
      </div>
    </section>
  )
}
