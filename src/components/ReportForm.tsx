import { useState, type FormEvent } from 'react'
import { EQUIPMENT, PRIORITY_LABELS } from '../data/rooms.ts'
import type { NewReport, Priority } from '../types.ts'
import './ReportForm.css'

interface ReportFormProps {
  roomNumber: number
  onSubmit: (report: NewReport) => void
}

const MIN_DESCRIPTION = 5

export default function ReportForm({ roomNumber, onSubmit }: ReportFormProps) {
  const [equipment, setEquipment] = useState<string>(EQUIPMENT[0])
  const [workstation, setWorkstation] = useState('')
  const [priority, setPriority] = useState<Priority>('sredni')
  const [description, setDescription] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [sent, setSent] = useState(false)

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const text = description.trim()
    if (text.length < MIN_DESCRIPTION) {
      setError(`Opisz problem (minimum ${MIN_DESCRIPTION} znaków).`)
      return
    }

    onSubmit({
      roomNumber,
      equipment,
      workstation: workstation ? Number(workstation) : undefined,
      priority,
      description: text,
    })

    setDescription('')
    setWorkstation('')
    setPriority('sredni')
    setError(null)
    setSent(true)
  }

  return (
    <form className="report-form" onSubmit={handleSubmit} noValidate>
      <div className="report-form__row">
        <label className="field">
          <span className="field__label">Sprzęt</span>
          <select value={equipment} onChange={(e) => setEquipment(e.target.value)}>
            {EQUIPMENT.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>

        <label className="field field--small">
          <span className="field__label">Stanowisko</span>
          <input
            type="number"
            min={1}
            max={99}
            placeholder="np. 4"
            value={workstation}
            onChange={(e) => setWorkstation(e.target.value)}
          />
        </label>
      </div>

      <fieldset className="field">
        <legend className="field__label">Priorytet</legend>
        <div className="priority-picker">
          {(Object.keys(PRIORITY_LABELS) as Priority[]).map((p) => (
            <label key={p} className={`priority-picker__option priority--${p}`}>
              <input
                type="radio"
                name="priority"
                value={p}
                checked={priority === p}
                onChange={() => setPriority(p)}
              />
              <span>{PRIORITY_LABELS[p]}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <label className="field">
        <span className="field__label">Opis problemu</span>
        <textarea
          rows={4}
          placeholder="Co się dzieje? Np. komputer nie włącza się po naciśnięciu przycisku."
          value={description}
          onChange={(e) => {
            setDescription(e.target.value)
            setSent(false)
          }}
          aria-invalid={error !== null}
        />
      </label>

      {error && <p className="report-form__error">{error}</p>}
      {sent && !error && <p className="report-form__success">Zgłoszenie zostało dodane.</p>}

      <button type="submit" className="report-form__submit">
        Zgłoś usterkę
      </button>
    </form>
  )
}
