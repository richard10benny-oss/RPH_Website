import { img } from './images'

// Only rp-hall.jpg is verified as a photograph of this hall; the rest of the
// reel was stock imagery of other places and has been removed. Add hall
// photos here as file keys.
export const LEGACY_SLIDES = ['rp-hall'].map(img)

// Category slots for "Our History & Memories". The descriptions are general
// statements true of the hall; the PHOTOS ARE EMPTY, awaiting real hall
// pictures. Set `image` to a file key in public/images once photos arrive.
export const MEMORIES = [
  { id: 'illumination', title: 'Illumination', theme: 'Light • Togetherness • RP Hall', image: null, gallery: '/gallery/illumination', text: 'Thousands of diyas set on bamboo frames to form a picture, lit together on the night of Diwali.' },
  { id: 'rangoli', title: 'Rangoli', theme: 'Colour • Patterns • RP Hall', image: null, gallery: '/gallery/rangoli', text: 'A large rangoli made by the hall for the inter-hall competition held alongside Illumination.' },
  { id: 'hall-teams', title: 'Hall teams', theme: 'Teams • Practice • Podiums', image: null, gallery: '/gallery/general-championship', text: 'Hall teams that represent R.P. in inter-hall sport.' },
  { id: 'cultural', title: 'Cultural activities', theme: 'Stage • Music • Drama', image: null, gallery: '/gallery/hall-activities', text: 'Cultural events in the General Championship and within the hall.' },
  { id: 'sports', title: 'Sports', theme: 'Field • Court • Track', image: null, gallery: '/gallery/general-championship', text: 'Inter-hall sports contested as part of the General Championship.' },
  { id: 'freshers', title: 'Freshers', theme: 'New batch • First days', image: null, gallery: '/gallery/hall-activities', text: 'The welcome for each new batch of residents.' },
  { id: 'farewells', title: 'Farewells', theme: 'Final year • Send-off', image: null, gallery: '/gallery/hall-activities', text: 'The send-off for the graduating batch.' },
  { id: 'traditions', title: 'Hall traditions', theme: 'Festivals • Rituals', image: null, gallery: '/gallery/hall-activities', text: 'Festivals and customs kept by every batch.' },
  { id: 'milestones', title: 'Important milestones', theme: 'Dates • Firsts', image: null, gallery: null, text: 'Key dates in the history of the hall.' },
].map((m) => ({ ...m, image: m.image ? img(m.image) : null }))

// VERIFIED. Re-exported from gcResults.js, which is derived from the
// Gymkhana's own published results. Most recent session first.
export { GC_HISTORY } from './gcResults'
