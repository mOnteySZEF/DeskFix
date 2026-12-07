export type Priority = 'niski' | 'sredni' | 'wysoki' | 'krytyczny'

export type Status = 'nowe' | 'w-trakcie' | 'rozwiazane'

export interface Room {
  /** Numer sali wyświetlany na kafelku. */
  number: number
}

export interface Report {
  id: string
  roomNumber: number
  equipment: string
  /** Numer stanowiska w sali (opcjonalny). */
  workstation?: number
  description: string
  priority: Priority
  status: Status
  /** Data utworzenia w formacie ISO. */
  createdAt: string
}

/** Dane, które użytkownik wpisuje w formularzu zgłoszenia. */
export type NewReport = Omit<Report, 'id' | 'status' | 'createdAt'>
