import { img } from './images'

// Year timeline shared by every gallery page, same style as Hall Council.
export const GALLERY_YEARS = [
  { id: '2025-26', label: '2025–26' },
  { id: '2024-25', label: '2024–25' },
  { id: '2023-24', label: '2023–24' },
  { id: 'earlier', label: 'Earlier' },
]

// ALBUM SLOTS. Every photo that used to be listed here was a stand-in from
// Wikimedia Commons -- rangoli from Roorkee, football from elsewhere in West
// Bengal, a stock drone -- and none of it showed this hall. All removed.
//
// The albums themselves stay so photos can be dropped in per year:
//   photos: {}
// Put the files in public/images and list their keys. A `cover` is the album
// thumbnail; null means the album shows as empty until photos arrive.
export const CATEGORIES = [
  {
    id: 'illumination',
    title: 'Illumination',
    theme: 'Light • Togetherness • RP Hall',
    cover: null,
    kind: 'years',
    photos: {},
  },
  {
    id: 'rangoli',
    title: 'Rangoli',
    theme: 'Colour • Patterns • RP Hall',
    cover: null,
    kind: 'years',
    photos: {},
  },
  {
    id: 'general-championship',
    title: 'General Championship',
    theme: 'Sport • Teamwork • RP Hall',
    cover: null,
    kind: 'sports',
  },
  {
    id: 'alumni-meet',
    title: 'Alumni Meet',
    theme: 'Batches • Reunion • RP Hall',
    cover: null,
    kind: 'years',
    photos: {},
  },
  {
    id: 'hall-activities',
    title: 'Other Hall Activities',
    theme: 'Festivals • Drives • RP Hall',
    cover: null,
    kind: 'events',
  },
]

export const GC_SPORTS = [
  { id: 'football', title: 'Football', cover: null, photos: {} },
  { id: 'cricket', title: 'Cricket', cover: null, photos: {} },
  { id: 'basketball', title: 'Basketball', cover: null, photos: {} },
  { id: 'athletics', title: 'Athletics', cover: null, photos: {} },
  { id: 'table-tennis', title: 'Table Tennis', cover: null, photos: {} },
  { id: 'badminton', title: 'Badminton', cover: null, photos: {} },
  { id: 'volleyball', title: 'Volleyball', cover: null, photos: {} },
  { id: 'other-events', title: 'Other Events', cover: null, photos: {} },
]

// Event slots. Names are real hall events; photos empty until supplied.
export const HALL_ACTIVITIES = [
  { id: 'janmashtami', title: 'Janmashtami', photos: {} },
  { id: 'sweet-eating-competition', title: 'Sweet Eating Competition', photos: {} },
  { id: 'cleaning-drive', title: 'Cleaning Drive', photos: {} },
]

export function getCategory(id) {
  return CATEGORIES.find((c) => c.id === id)
}

export function photoList(keys = [], caption) {
  return keys.map((key) => ({ key, src: img(key), alt: caption }))
}

export function yearsWithPhotos(photos = {}) {
  return GALLERY_YEARS.filter((y) => photos[y.id]?.length)
}

export function allPhotos(photos = {}) {
  return Object.values(photos).flat()
}

// EMPTY SLOT -- the gallery landing collage.
// Shape: { key, caption, size?: 'big'|'tall'|'wide' }
// `key` is a file in public/images. Empty until hall photos arrive.
export const HIGHLIGHTS = []
