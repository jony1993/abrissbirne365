// Texte für 2027
// Nummer = Bildnummer in public/images/2027 (2 = 1. Januar, 3 = 2. Januar, ... 366 = 31. Dezember)
// Blatt 1 ist das Deckblatt mit index.png
// Blatt 2 bis 11 sind Platzhalter aus 2026 und werden noch ersetzt
import type { DayData } from './calendar'

export const calendarData2027: Record<number, DayData> = {
  1: {
    title: 'Abriss-Kalender 2027',
    description: 'Das Jahr 2027 beginnt mit den Highlights des vergangenen Jahres; wäre ja schad drum.________Burganlage der 2020er.'
  },
  2: {
    description: 'Vielleicht wäre es doch besser im Gewerbegebiet aufgehoben.'
  },
  3: {
    description: 'Gekonnte Hangbebauung I'
  },
  4: {
    description: 'Gekonnte Hangbebauung II'
  },
  5: {
    description: 'Besondere Leute brauchen besondere Häuser I'
  },
  6: {
    description: 'Mein Legohaus'
  },
  7: {
    description: 'Besondere Leute brauchen besondere Häuser II'
  },
  8: {
    description: 'Südseiten-Ästhetik'
  },
  9: {
    description: '"Versuchs mal mit Gemütlichkeit"'
  },
  10: {
    description: 'Einfach nur schön'
  },
  11: {
    description: 'Ohne Worte'
  },
}
