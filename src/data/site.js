export const SITE = {
  name: 'R.P. Hall of Residence',
  fullName: 'Rajendra Prasad Hall of Residence',
  institute: 'IIT Kharagpur',
  motto: 'Excellence and Efficiency',
  mottoHindi: 'श्रेष्ठता एवं दक्षता',
}

// The complaint register is a Google Form rather than a feature of this site.
// Deliberate: a form keeps named grievances out of a student-run database and
// routes them straight to the council's inbox. Replacing it later means
// changing this one constant.
export const COMPLAINT_FORM_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLScH3w8bn8ZsuqTmllRBOEQVWBHQY5LYGc0DZaPdp0QJ4W-HJA/viewform'

// TODO(Q19): add the hall's social media URLs. Empty entries render as
// non-clickable icons.
export const SOCIAL_LINKS = [
  { name: 'Instagram', icon: 'instagram', url: '' },
  { name: 'LinkedIn', icon: 'linkedin', url: '' },
  { name: 'YouTube', icon: 'youtube', url: '' },
  { name: 'X', icon: 'x', url: '' },
]
