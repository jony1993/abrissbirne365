import { calendarData, type DayData } from './calendar'
import { calendarData2027 } from './calendar-2027'

export interface CalendarYear {
  year: number
  imagePath: string
  storageKey: string
  days: Record<number, DayData>
}

// Ein neues Jahr wird ab dem 1. Januar automatisch angezeigt
export const calendarYears: CalendarYear[] = [
  { year: 2026, imagePath: '/images', storageKey: 'abrisskalender_position', days: calendarData },
  { year: 2027, imagePath: '/images/2027', storageKey: 'abrisskalender_position_2027', days: calendarData2027 }
]

// Das Jahr, das zu einem Kalenderjahr gehört (vor dem ersten das erste, nach dem letzten das letzte)
export function getYearFor(year: number): CalendarYear {
  return calendarYears.filter(y => y.year <= year).at(-1) ?? calendarYears[0]!
}
