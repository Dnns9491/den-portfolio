// Ids of the page sections, shared by the sections themselves and the
// scroll indicator so the two can never drift apart.
export const SECTION = {
  home: 'home',
  skills: 'skills',
  experience: 'experience',
  projects: 'projects',
  contact: 'contact',
}

// Entries shown in the technical scroll indicator, top to bottom.
export const SECTION_NAV = [
  { id: SECTION.home, number: '01', label: 'INTRO' },
  { id: SECTION.skills, number: '02', label: 'SKILLS' },
  { id: SECTION.experience, number: '03', label: 'CAREER' },
  { id: SECTION.projects, number: '04', label: 'WORK' },
  { id: SECTION.contact, number: '05', label: 'CONTACT' },
]
