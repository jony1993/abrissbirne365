// Texte für 2027
// Nummer = Bildnummer in public/images/2027 (2 = 1. Januar, 3 = 2. Januar, ... 366 = 31. Dezember)
// Blatt 1 ist das Deckblatt mit index.png
// Blatt 2 bis 11 sind Platzhalter aus 2026 und werden noch ersetzt
import type { DayData } from './calendar'

export const calendarData2027: Record<number, DayData> = {
  1: {
    title: 'Abriss-Kalender 2027',
    description: 'Ein Abrisskalender für jeden Tag'
  },
  2: {
    description: 'Wohn-Silo'
  },
  3: {
    description: 'Wohn-Trafo'
  },
  4: {
    description: 'Ach wäre ich doch Schneewittchen'
  },
  5: {
    description: 'Thujen-Garde'
  },
  6: {
    description: 'Für alle Ewigkeit'
  },
  7: {
    description: 'Haus ohne Gesicht'
  },
  8: {
    description: 'Ohne Worte'
  },
  9: {
    description: 'Dachlandschaft'
  },
  10: {
    description: 'Einfügung in die Nachbarbebauung am Dorfrand'
  },
  11: {
    description: 'Ohne Worte'
  },
}
