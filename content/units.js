/* Exam areas and study units.
   notes: true once content/notes/<id>.js exists. q: number of questions in content/questions/<id>.js.
   lo and hi are each area's share of the real exam; n is how many of the 100 practice exam questions each area gets. */
const AREAS = [
  { id: 'scene',     name: 'Scene size-up and safety',           lo: 15, hi: 19, n: 17 },
  { id: 'primary',   name: 'Primary assessment',                 lo: 39, hi: 43, n: 42 },
  { id: 'secondary', name: 'Secondary assessment',               lo: 5,  hi: 9,  n: 7 },
  { id: 'treatment', name: 'Patient treatment and transport',    lo: 20, hi: 24, n: 22 },
  { id: 'ops',       name: 'Operations',                         lo: 10, hi: 14, n: 12 }
];
const UNITS = [
  { id: 'ems-safety',     area: 'scene',     name: 'EMS systems and workforce safety',      notes: true, q: 16 },
  { id: 'legal',          area: 'scene',     name: 'Legal and ethical issues',    notes: true, q: 16 },
  { id: 'lifting',        area: 'scene',     name: 'Lifting and moving',   notes: true, q: 15 },

  { id: 'airway',         area: 'primary',   name: 'Airway',   notes: true, q: 22 },
  { id: 'shock',          area: 'primary',   name: 'Shock',   notes: true, q: 16 },
  { id: 'bls',            area: 'primary',   name: 'BLS resuscitation',   notes: true, q: 18 },
  { id: 'bleeding',       area: 'primary',   name: 'Bleeding',   notes: true, q: 16 },
  { id: 'pediatrics',     area: 'primary',   name: 'Pediatrics', notes: true, q: 42 },
  { id: 'geriatrics',     area: 'primary',   name: 'Geriatrics', notes: true, q: 34 },

  { id: 'anatomy',        area: 'secondary', name: 'Terminology, anatomy and life span',   notes: true, q: 17 },
  { id: 'assessment',     area: 'secondary', name: 'Patient assessment',   notes: true, q: 20 },

  { id: 'pharmacology',   area: 'treatment', name: 'Pharmacology',   notes: true, q: 34 },
  { id: 'respiratory',    area: 'treatment', name: 'Medical overview and respiratory',   notes: true, q: 20 },
  { id: 'cardiovascular', area: 'treatment', name: 'Cardiovascular',   notes: true, q: 17 },
  { id: 'neurologic',     area: 'treatment', name: 'Neurologic',   notes: true, q: 16 },
  { id: 'gi-urologic',    area: 'treatment', name: 'GI and urologic',   notes: true, q: 15 },
  { id: 'endocrine',      area: 'treatment', name: 'Endocrine and hematologic',   notes: true, q: 15 },
  { id: 'allergy',        area: 'treatment', name: 'Allergy',   notes: true, q: 15 },
  { id: 'toxicology',     area: 'treatment', name: 'Toxicology',   notes: true, q: 16 },
  { id: 'behavioral',     area: 'treatment', name: 'Behavioral',   notes: true, q: 15 },
  { id: 'gynecologic',    area: 'treatment', name: 'Gynecologic',   notes: true, q: 16 },
  { id: 'trauma',         area: 'treatment', name: 'Trauma overview',   notes: true, q: 16 },
  { id: 'soft-tissue',    area: 'treatment', name: 'Soft tissue',  notes: true, q: 16 },
  { id: 'face-neck',      area: 'treatment', name: 'Face and neck', notes: true, q: 16 },
  { id: 'head-spine',     area: 'treatment', name: 'Head and spine', notes: true, q: 17 },
  { id: 'chest',          area: 'treatment', name: 'Chest', notes: true, q: 16 },
  { id: 'abdominal',      area: 'treatment', name: 'Abdominal and genitourinary', notes: true, q: 16 },
  { id: 'orthopaedic',    area: 'treatment', name: 'Orthopaedic', notes: true, q: 17 },
  { id: 'environmental',  area: 'treatment', name: 'Environmental', notes: true, q: 17 },
  { id: 'obstetrics',     area: 'treatment', name: 'Obstetrics and newborns', notes: true, q: 36 },
  { id: 'special',        area: 'treatment', name: 'Special challenges', notes: true, q: 15 },

  { id: 'teamwork',       area: 'ops',       name: 'Communication and teamwork', notes: true, q: 16 },
  { id: 'transport',      area: 'ops',       name: 'Transport', notes: true, q: 16 },
  { id: 'extrication',    area: 'ops',       name: 'Extrication and rescue', notes: true, q: 16 },
  { id: 'incident',       area: 'ops',       name: 'Incident management and triage', notes: true, q: 17 },
  { id: 'terrorism',      area: 'ops',       name: 'Terrorism and disaster', notes: true, q: 16 }
];
