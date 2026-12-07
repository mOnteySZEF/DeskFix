import './RoomTile.css'

interface RoomTileProps {
  number: number
  openCount: number
  onClick: () => void
}

export default function RoomTile({ number, openCount, onClick }: RoomTileProps) {
  const label =
    openCount > 0 ? `Sala nr ${number}, otwarte zgłoszenia: ${openCount}` : `Sala nr ${number}`

  return (
    <button type="button" className="room-tile" onClick={onClick} aria-label={label}>
      <span className="room-tile__label">SALA</span>
      <span className="room-tile__nr">NR</span>
      <span className="room-tile__number">{number}</span>
      {openCount > 0 && (
        <span className="room-tile__badge" aria-hidden="true">
          {openCount}
        </span>
      )}
    </button>
  )
}
