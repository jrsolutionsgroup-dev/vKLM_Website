// Documentation library. Files live in /documents and are only served to members with access.
// access: 'all' = every academy member, 'se' / 'me' = rating role, or a list of type rating course ids.
module.exports = [
  { id: 'syllabus', file: 'vKLM Flight Academy Training Syllabus.pdf', title: 'vKLM Flight Academy Training Syllabus', group: 'General', access: 'all' },
  { id: 'da40', file: 'vKLM DA40 NG Pilot Handbook.pdf', title: 'DA40 NG Pilot Handbook', group: 'Single Engine Rating', access: 'se' },
  { id: 'da42', file: 'vKLM DA42 NG Pilot Handbook.pdf', title: 'DA42 NG Pilot Handbook', group: 'Multi Engine Rating', access: 'me' },
  { id: 'a320', file: 'vKLM_A320_Family_Pilot_Handbook.pdf', title: 'A320 Family Pilot Handbook (A321neo)', group: 'Type Rating', access: ['tr-a321'] },
  { id: 'a330', file: 'vKLM_A330_Pilot_Handbook.pdf', title: 'A330 Pilot Handbook (A330 and A350)', group: 'Type Rating', access: ['tr-a330', 'tr-a350'] },
  { id: 'b737', file: 'vKLM_737NG_Pilot_Handbook.pdf', title: '737NG Pilot Handbook', group: 'Type Rating', access: ['tr-b737'] },
  { id: 'b744', file: 'vKLM_747-400F_Pilot_Handbook.pdf', title: '747-400F Pilot Handbook', group: 'Type Rating', access: ['tr-b744'] },
  { id: 'b777', file: 'vKLM_777_Pilot_Handbook.pdf', title: '777 Pilot Handbook', group: 'Type Rating', access: ['tr-b777'] },
  { id: 'b787', file: 'vKLM_787_Pilot_Handbook.pdf', title: '787 Pilot Handbook', group: 'Type Rating', access: ['tr-b787'] },
  { id: 'ejet', file: 'vKLM_E-Jet_Pilot_Handbook.pdf', title: 'E-Jet Pilot Handbook (E175, E190, E195-E2)', group: 'Type Rating', access: ['tr-e190', 'tr-e295'] },
];
