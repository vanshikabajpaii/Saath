export const sampleProfile = {
  fullName: 'Ananya Rao',
  preferredName: 'Ananya',
  dateOfBirth: '14 Mar 2004',
  city: 'Bengaluru',
  emergencyContact: {
    name: 'Suresh Rao',
    relationship: 'Father',
    phone: '+91 90000 00000 (placeholder)',
  },
  optionalMedical: {
    bloodGroup: 'O+',
    allergies: 'Penicillin (self-reported)',
    medications: 'None listed',
    conditions: 'None listed',
    notes: 'Wears contact lenses.',
  },
  consent:
    'In a later version, this information would be shared only inside an authorised incident room, and only after the profile owner had given consent. This screen is a frontend preview. There is no login, no access control, and no public search.',
  sharePreview: [
    'Preferred name',
    'Emergency contact name and phone',
    'Optional medical notes the owner chose to include',
    'A timestamp showing when the profile was last updated',
  ],
  lastUpdated: '12 Dec 2026',
}
