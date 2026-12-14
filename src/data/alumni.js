// EMPTY SLOT -- awaiting the GS Alumni Affairs.
//
// The twelve entries that used to sit here were a repeated template from the
// design mockup ("Alumnus Name", "Position", "Organization") and rendered as
// twelve identical cards. Gone rather than shown.
//
// Shape of a real entry:
//   {
//     era: one of the ALUMNI_ERAS ids below,
//     name, degree, department, batch,
//     position, organization,
//     achievements: [],          // short lines, omit rather than invent
//     message: '',               // optional, to current residents
//     photo: null,               // file key in public/images, or null for initials
//   }
//
// Note on photos: do not use a picture found on the web. Ask the alumnus, or
// leave `photo` null and the card shows their initials.

export const ALUMNI_ERAS = [
  { id: 'all', label: 'All eras' },
  { id: '1970-1999', label: '1970s–1990s' },
  { id: '2000-2010', label: '2000s–2010s' },
  { id: '2011-present', label: '2011–Present' },
]

export const ALUMNI = []
