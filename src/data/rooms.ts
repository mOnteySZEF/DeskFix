import type { Priority, Room, Status } from '../types.ts'

/**
 * Lista sal. Na razie dane są na sztywno – docelowo będą pobierane z MariaDB.
 */
export const ROOMS: Room[] = [
  12, 13, 14, 15, 16, 17,
  21, 22, 23, 24, 25, 26,
  32, 33, 34, 35, 36, 37,
].map((number) => ({ number }))

export const EQUIPMENT = [
  'Komputer',
  'Monitor',
  'Klawiatura / mysz',
  'Projektor',
  'Drukarka',
  'Sieć / Internet',
  'Inne',
] as const

export const PRIORITY_LABELS: Record<Priority, string> = {
  niski: 'Niski',
  sredni: 'Średni',
  wysoki: 'Wysoki',
  krytyczny: 'Krytyczny',
}

export const STATUS_LABELS: Record<Status, string> = {
  nowe: 'Nowe',
  'w-trakcie': 'W trakcie',
  rozwiazane: 'Rozwiązane',
}
