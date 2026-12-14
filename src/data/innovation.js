// EMPTY SLOT -- awaiting the GS Technology Affairs.
// The figures that used to sit here (100+ projects, 12 startups, 8 patents,
// 25+ national and 15+ international wins, 40+ hackathons) came from a design
// mockup. None was ever counted. Shape: { icon, value, label }
export const INNOVATION_STATS = []

// Category slots. The titles and descriptions describe what each section is
// for; they make no claim about what the hall has built. Photos removed --
// they were stock images of other people's robots and drones.
export const BUILD_AREAS = [
  { id: 'top', icon: 'bulb', image: null, title: 'Top Innovations', text: 'Some of the best and most impactful innovations by RPians.' },
  { id: 'open-source', icon: 'code', image: null, title: 'Open-Source Contributions', text: 'GitHub repositories, websites, applications and other open-source work built by RPians.' },
  { id: 'real-world', icon: 'globe', image: null, title: 'Real-World Problems Solved', text: 'Projects that solve practical, social or technical problems.' },
  { id: 'products', icon: 'box', image: null, title: 'Popular Apps, Websites and Products', text: 'Apps, websites and products built by RPians.' },
  { id: 'research', icon: 'book', image: null, title: 'Research Work / Publications', text: 'Research papers, publications and other significant research work by RPians.' },
]

export const OPPORTUNITY_TYPES = ['Internship', 'Project', 'Full-time', 'Other']

// EMPTY SLOT -- awaiting real student projects.
// Everything that used to be here (RP Weather Station Network, Campus
// Navigator, Low-Cost Water Purifier, Financial Analytics Platform, Cultural
// Archive) was invented for the design mockup. No RPian built them.
//
// Shape: { id, area, title, summary, image, tags: [], team: [], timeline }
//   `area` must match a BUILD_AREAS id.
export const FEATURED_PROJECTS = []

// EMPTY SLOT -- awaiting real projects looking for collaborators.
// Shape: { id, status: 'Open'|'Looking', title, summary, skills: [],
//          needed, type, kind, image }
export const ONGOING_PROJECTS = []

// TODO(Q10): URL of the external form for people who want their project
// listed. While empty, the button sends visitors to log in.
export const PROJECT_SUBMISSION_FORM_URL = ''
