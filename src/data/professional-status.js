export const statusTypes = {
  available: { label: 'Available for work', color: '#87d3a2', description: 'Open to new opportunities.' },
  employed: { label: 'Currently employed', color: '#86b9ed', description: 'Currently working with a company or team.' },
  projects: { label: 'Working on projects', color: '#e8b769', description: 'Creative or development projects in progress.' },
  freelance: { label: 'Available for freelance', color: '#bd9be7', description: 'Open to freelance projects and collaborations.' },
  unavailable: { label: 'Currently unavailable', color: '#ababab', description: 'Not accepting new opportunities at the moment.' },
};

// Use null for details you have not confirmed for public display.
export const professionalStatus = {
  primaryStatus: 'available',
  employment: { active: false, company: null, role: null, startDate: null },
  availability: { fullTime: true, partTime: true, freelance: true },
  projects: { active: null, items: [] }, // Items may have name, category, and status.
  lastUpdated: '2026-12-03',
};
