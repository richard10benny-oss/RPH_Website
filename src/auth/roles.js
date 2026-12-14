// Single source of truth for roles, what each role may do, and the navbar.

import { COMPLAINT_FORM_URL } from '../data/site'

export const ROLES = {
  STUDENT: 'student',
  ALUMNI: 'alumni',
  HALL_COUNCIL: 'hall_council',
  WARDEN: 'warden',
}

export const ROLE_LABELS = {
  student: 'Student',
  alumni: 'Alumni',
  hall_council: 'Hall Council',
  warden: 'Warden',
}

const { STUDENT, ALUMNI, HALL_COUNCIL, WARDEN } = ROLES

export const PERMISSIONS = {
  // Notices and events are PUBLIC -- they carry no permission at all and are
  // not listed here. They are the hall's announcements; requiring an account
  // to read them would defeat the point, and the database policies already
  // allow anonymous reads.

  // Managing them is staff work.
  'notices.manage': [HALL_COUNCIL, WARDEN],
  'events.manage': [HALL_COUNCIL, WARDEN],

  // Filing a complaint needs an account. The Google Form checks for an
  // institute address but cannot tell an R.P. resident from any other IIT
  // Kharagpur student, so the gate is here instead.
  'complaints.file': [STUDENT, HALL_COUNCIL, WARDEN],
  'complaints.create': [STUDENT, HALL_COUNCIL],
  'complaints.review': [HALL_COUNCIL, WARDEN],
  'innovation.postProject': [STUDENT, HALL_COUNCIL],
  'innovation.postOpportunity': [ALUMNI],
  'opportunities.view': [STUDENT, ALUMNI, HALL_COUNCIL, WARDEN],
  'funding.view': [ALUMNI],
  'funding.donate': [ALUMNI],
  'recruitment.manage': [ALUMNI],
  'fundingRequests.view': [WARDEN, HALL_COUNCIL],
  'profile.view': [STUDENT, ALUMNI, HALL_COUNCIL, WARDEN],
}

export function can(user, permission) {
  if (!permission) return true
  if (!user) return false
  return (PERMISSIONS[permission] ?? []).includes(user.role)
}

// Order follows section 1 of the requirements. Home is the logo.
//
// An item has either `to` (an in-app route) or `href` (an external link).
// The complaint register is external and carries no permission, so every
// resident can reach it without an account -- which is the point of moving it
// to a form.
export const NAV_ITEMS = [
  { to: '/hall-council', label: 'Hall Council' },
  { to: '/our-legacy', label: 'Our Legacy' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/innovation', label: 'Innovation' },
  { href: COMPLAINT_FORM_URL, label: 'File a Complaint', permission: 'complaints.file' },
  { to: '/funding', label: 'Funding', permission: 'funding.view' },
  { to: '/recruitment', label: 'Recruitment', permission: 'recruitment.manage' },
  { to: '/funding-requests', label: 'Funding Requests', permission: 'fundingRequests.view' },
]

// Stable key for an item whether it is internal or external.
export const navKey = (item) => item.to ?? item.href

export function navItemsFor(user) {
  return NAV_ITEMS.filter((item) => can(user, item.permission) && !(item.hideWith && can(user, item.hideWith)))
}

// Every role lands on Home after logging in.
export const LANDING_PATH = '/'
