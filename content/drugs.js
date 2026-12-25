/* The eight main drugs an EMT gives or assists with. */
const DRUG_COLS = [['give', 'Give for'], ['avoid', 'Do not give'], ['dose', 'Dose'], ['route', 'Route'], ['does', 'What it does']];
const DRUGS = [
  { name: 'Aspirin', give: 'Chest pain that suggests ACS or a heart attack',
    avoid: 'Allergy to aspirin or NSAIDs, GI bleeding, hemorrhagic stroke, bleeding disorder, full dose already taken',
    dose: '<b>324 mg</b>, usually four 81 mg chewable tablets', route: 'By mouth, chewed and swallowed', does: 'Keeps platelets from clumping' },
  { name: 'Nitroglycerin', give: 'Chest pain that suggests ACS or a heart attack. Must be prescribed to the patient',
    avoid: 'Systolic <b>under 90</b>. Erectile dysfunction drug in the last 24 to 48 hours, head injury',
    dose: '<b>0.4 mg</b> or as prescribed, up to 3 doses in total', route: 'Under the tongue, tablet or spray', does: 'Widens blood vessels, which lowers preload and afterload and improves coronary blood flow' },
  { name: 'Oxygen', give: 'Suspected hypoxia, respiratory distress, shock, trauma, cardiac arrest',
    avoid: 'None absolute. Use caution in COPD without distress',
    dose: 'Nasal cannula <b>1–6 L/min</b><br>Nonrebreather <b>10–15 L/min</b><br>Bag-mask <b>15 L/min or more</b>', route: 'Inhaled', does: 'Raises the oxygen available to the tissues' },
  { name: 'Albuterol', give: 'Bronchospasm from asthma or COPD, wheezing, anaphylaxis with wheezing',
    avoid: 'Hypersensitivity, cardiac dysrhythmias',
    dose: '<b>2.5 mg</b> in 3 mL saline, up to 3 doses in total', route: 'Nebulizer at about 6 L/min, until it mists', does: 'Beta-2 agonist. Relaxes airway smooth muscle, so the bronchi open' },
  { name: 'Epinephrine', give: 'Respiratory failure from anaphylaxis, severe asthma, airway swelling',
    avoid: 'None in an emergency. Relative: heart disease, hypertension',
    dose: 'Adult <b>0.3 mg</b><br>Child <b>0.15 mg</b><br>May repeat once if no better in 5 minutes', route: 'Into the muscle (IM)', does: 'Alpha and beta agonist. Narrows blood vessels, opens the bronchi, raises heart rate and contractility' },
  { name: 'Ipratropium', give: 'Bronchospasm from asthma or COPD, wheezing',
    avoid: 'Hypersensitivity',
    dose: '<b>0.5 mg</b> in 2.5 mL, up to 3 doses in total', route: 'Nebulizer at about 6 L/min, until it mists', does: 'Anticholinergic. Blocks the signal that tightens airway smooth muscle' },
  { name: 'Naloxone', give: 'Suspected opioid overdose with respiratory depression',
    avoid: 'Hypersensitivity (rare). Caution in opioid dependence, since it may cause withdrawal',
    dose: 'Adult <b>2 mg</b>, 1 mg per nostril<br>Child <b>1 mg</b>, 0.5 mg per nostril<br>May repeat once in 5 minutes if breathing is no better', route: 'Into the nose (IN)', does: 'Opioid antagonist. Pushes opioids off their receptors and reverses respiratory depression' },
  { name: 'Oral glucose', give: 'Blood glucose under 60 mg/dL with a gag reflex and able to swallow',
    avoid: 'Unconscious, cannot protect the airway, or altered with no gag reflex',
    dose: '<b>15–25 g</b>, one full tube', route: 'By mouth, inside the cheek (buccal)', does: 'Raises blood glucose' }
];
