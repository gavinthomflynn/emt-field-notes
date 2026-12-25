/* Study plan. Each task links to the exact page it describes.
   Days are balanced by reading length, pictures and number of questions, about 75 minutes each.
   [kind, target, label]: notes, quiz, section, full and retry are named automatically unless a label is given. */
const DEADLINE = '2027-01-06';
const PLAN = {
  '2026-12-25': [['notes', 'pediatrics/body', 'Pediatrics: body, ages and assessment'], ['notes', 'pediatrics/vitals', 'Pediatrics: vital signs, breathing and choking'], ['quiz', 'pediatrics'], ['notes', 'pharmacology'], ['quiz', 'pharmacology'], ['drugs', 'read', 'Drugs: read all 8']],
  '2026-12-26': [['notes', 'pediatrics/equipment', 'Pediatrics: airway tools, cardiac arrest and shock'], ['notes', 'pediatrics/dehydration', 'Pediatrics: dehydration, seizures and poisoning'], ['notes', 'pediatrics/trauma', 'Pediatrics: trauma, triage and abuse'], ['quiz', 'pediatrics'], ['notes', 'geriatrics'], ['quiz', 'geriatrics'], ['drugs', 'dose', 'Drugs: hide Dose']],
  '2026-12-27': [['notes', 'obstetrics'], ['quiz', 'obstetrics'], ['notes', 'gynecologic'], ['quiz', 'gynecologic'], ['notes', 'shock'], ['notes', 'bleeding'], ['drugs', 'give', 'Drugs: hide each column, one at a time']],
  '2026-12-28': [['notes', 'airway'], ['quiz', 'airway'], ['notes', 'respiratory'], ['quiz', 'respiratory'], ['notes', 'bls'], ['notes', 'cardiovascular']],
  '2026-12-29': [['section', 'primary'], ['notes', 'assessment'], ['notes', 'anatomy'], ['notes', 'ems-safety'], ['notes', 'legal'], ['drugs', 'avoid', 'Drugs: hide Do not give']],
  '2026-12-30': [['section', 'secondary'], ['notes', 'lifting'], ['notes', 'neurologic'], ['quiz', 'neurologic'], ['notes', 'endocrine'], ['quiz', 'endocrine']],
  '2026-12-31': [['section', 'scene'], ['notes', 'allergy'], ['quiz', 'allergy'], ['notes', 'toxicology'], ['quiz', 'toxicology'], ['drugs', 'all', 'Drugs: all columns hidden']],
  '2027-01-01': [['full'], ['overview', '', 'Overview: find your weakest units']],
  '2027-01-02': [['retry'], ['notes', 'gi-urologic'], ['quiz', 'gi-urologic'], ['notes', 'behavioral'], ['quiz', 'behavioral'], ['notes', 'trauma'], ['notes', 'abdominal']],
  '2027-01-03': [['notes', 'soft-tissue'], ['notes', 'face-neck'], ['notes', 'head-spine'], ['notes', 'chest'], ['notes', 'orthopaedic'], ['notes', 'special']],
  '2027-01-04': [['notes', 'environmental'], ['section', 'treatment'], ['notes', 'teamwork'], ['notes', 'transport'], ['notes', 'extrication'], ['notes', 'incident']],
  '2027-01-05': [['notes', 'terrorism'], ['section', 'ops'], ['retry'], ['overview', '', 'Notes: weakest units from Overview'], ['drugs', 'all', 'Drugs: all columns hidden']],
  '2027-01-06': []
};
