import { GC_MEDALS } from './gcResults'

// EMPTY SLOT -- awaiting the hall office.
// Nothing here is published until someone confirms it. The figures that used
// to sit here (700+ boarders, 80+ hall workers, 1000+ alumni) were copied from
// a mockup and were never verified, so they are gone rather than guessed at.
// The year of establishment, 1954, IS verified -- it is on the hall plaque --
// and can go back the moment the rest are confirmed.
//
// Shape: { icon, value, label }
//   icon: one of users | building | cap | trophy
// Example once confirmed:
//   { icon: 'building', value: '1954', label: 'Year of Establishment' },
export const HALL_STATS = []

// VERIFIED. Source: the Technology Students' Gymkhana's own published GC
// results, https://gymkhana.iitkgp.ac.in/results/gc -- see gcResults.js for
// how these were derived and what they do and do not cover.
//
// These replace the earlier Illumination 12/9/8 and Rangoli 10/7/6 figures,
// which came from a mockup. The Gymkhana publishes no Illumination or Rangoli
// results at all, so those can only come from the hall's own records.
export const MEDAL_TALLY = [
  { event: 'Sports & Games', icon: 'trophy', ...GC_MEDALS['Sports & Games'] },
  { event: 'Social & Cultural', icon: 'flower', ...GC_MEDALS['Social & Cultural'] },
  { event: 'Technology', icon: 'code', ...GC_MEDALS.Technology },
]

export const NOTICE_CATEGORIES = ['All', 'General', 'Events', 'Academics', 'Mess', 'Maintenance']

// EMPTY SLOT -- awaiting the hall council.
// Shape: { id, day: 'DD', month: 'Mon', category, title, text }
// `category` must be one of NOTICE_CATEGORIES above.
export const NOTICES = []

// EMPTY SLOT -- awaiting the hall council.
// Shape: { date: 'YYYY-MM-DD', title, place }
export const HALL_EVENTS = []

// EMPTY SLOT -- awaiting the warden and the Hall President.
// The section stays out of the page until a real message arrives; an empty
// quote card with "Message to be added" is worse than no section at all.
// Shape: { heading, name, role, message }
export const REFLECTIONS = []
