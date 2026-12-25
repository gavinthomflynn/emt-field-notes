addNotes('respiratory', {
  sections: [
    { id: 'assess', h: 'Assess the breathing', html: `
      <p>Decide first: is this patient moving enough air? If not, <b>ventilate</b>. The cause can wait.</p>
      <div class="tw"><table><thead><tr><th>Distress</th><th>Failure</th></tr></thead><tbody>
      <tr><td>Working hard, still moving air</td><td>Tiring, moving too little air</td></tr>
      <tr><td>Alert, anxious</td><td>Sleepy, confused</td></tr>
      <tr><td>Fast rate</td><td>Slow, irregular or shallow</td></tr>
      <tr><td><b>Oxygen, position, medicine, CPAP</b></td><td><b>Bag-mask ventilation</b></td></tr></tbody></table></div>
      <p>Tripod position, retractions, pursed lips, nasal flaring and one- or two-word answers all mean serious trouble. Restlessness can be the first sign of low oxygen.</p>
      <h3>History: PASTE</h3>
      <p><b>P</b>rogression, <b>a</b>ssociated chest pain, <b>s</b>putum, <b>t</b>alking tiredness, <b>e</b>xercise tolerance. Also ask how today differs from normal, and whether the patient has ever been on a ventilator.</p>` },

    { id: 'sounds', h: 'Breath sounds', html: `
      ${fig('respiratory/listen', 'Stethoscope positions on the front and back of the chest', 'Listen on bare skin. Compare left with right for one full breath at each point.')}
      <div class="tw"><table><thead><tr><th>Sound</th><th>Like</th><th>Means</th><th>Think of</th></tr></thead><tbody>
      <tr><th>Wheezes</th><td>Whistling, mostly breathing out</td><td>Narrow lower airways</td><td>Asthma, COPD, allergic reaction, sometimes heart failure</td></tr>
      <tr><th>Crackles</th><td>Bubbling, mostly breathing in</td><td>Fluid in the alveoli</td><td>Heart failure, pneumonia</td></tr>
      <tr><th>Rhonchi</th><td>Low rattle</td><td>Mucus in large airways</td><td>COPD, pneumonia, bronchitis</td></tr>
      <tr><th>Stridor</th><td>High pitch, breathing in</td><td>Narrow upper airway</td><td>Croup, epiglottitis, object, allergic swelling</td></tr>
      <tr><th>Weak or absent</th><td>Little or nothing</td><td>Air is not getting there</td><td>Pneumothorax, fluid around the lung, severe asthma</td></tr></tbody></table></div>
      <p>For fluid, start at the lowest part of the lungs and work up.</p>` },

    { id: 'care', h: 'Care for every patient', html: `
      <ul><li>Let the patient choose the position. It is usually sitting up.</li>
      <li>Give oxygen to reach 94 to 98%. Use a nonrebreathing mask at 15 L/min for serious distress.</li>
      <li>Mental state falling, or breaths too shallow: <b>bag-mask</b>.</li>
      <li>Recheck breathing at least every 5 minutes.</li></ul>
      <h3>Help with an inhaler</h3>
      ${steps([['respiratory/mdi-1', 'EMT checking an inhaler while the patient wears an oxygen mask', 'Check the drug, patient, dose, date and doses already taken. Shake it.'], ['respiratory/mdi-2', 'EMT removing the oxygen mask', 'Remove the mask. The patient breathes out fully.'], ['respiratory/mdi-3', 'Patient with lips around the inhaler', 'Press at the start of a slow, deep breath. Hold it. Then put the oxygen back.']])}
      <p>The patient must be alert enough to do this. A spacer makes the timing easier.</p>
      <h3>Give a nebulizer</h3>
      ${steps([['respiratory/neb-2', 'Pouring medicine into the nebulizer cup', 'Check the medicine and pour it in.'], ['respiratory/neb-3', 'Mist coming from an assembled nebulizer', 'Connect the oxygen at about 6 L/min. Look for mist.'], ['respiratory/neb-4', 'Patient breathing through the nebulizer mouthpiece', 'Breathe in, hold for 3 to 5 seconds, breathe out.']])}
      <p><b>Side effects:</b> fast pulse, shaking, nervousness. For doses, see the Drugs tab.</p>` },

    { id: 'copd-chf', h: 'COPD or heart failure', html: `
      <p>Never hold back oxygen from a COPD patient who needs it.</p>
      ${fig('respiratory/copd', 'Normal, inflamed and blocked air sacs side by side', 'COPD: mucus and scarring trap air in stretched air sacs.')}
      ${fig('respiratory/edema', 'Body outline with an enlarged view of fluid-filled alveoli', 'Pulmonary edema: a weak left heart lets fluid back up into the alveoli.')}
      <div class="tw"><table style="min-width:640px"><thead><tr><th></th><th>COPD</th><th>Heart failure with fluid in the lungs</th></tr></thead><tbody>
      <tr><th>Onset</th><td>Slowly worse, often after an infection</td><td>Sudden, often wakes the patient at night</td></tr>
      <tr><th>History</th><td>Smoking, home oxygen, inhalers</td><td>High blood pressure, heart attack, diuretics</td></tr>
      <tr><th>Sounds</th><td>Wheezes, rhonchi</td><td>Crackles, sometimes wheezes</td></tr>
      <tr><th>Sputum</th><td>Thick mucus, or none</td><td>Pink and frothy</td></tr>
      <tr><th>Neck veins</th><td>Usually flat</td><td>Bulging</td></tr>
      <tr><th>Legs</th><td>Usually no swelling</td><td>Swollen</td></tr>
      <tr><th>Body</th><td>Thin with a barrel chest, pursed lips; or heavy and blue</td><td>Cannot lie flat, sweaty, anxious</td></tr>
      <tr><th>Care</th><td>Sit up, oxygen, inhaler, CPAP</td><td>Sit up, high-concentration oxygen, CPAP</td></tr></tbody></table></div>
      <p>Many patients have both. Treat the patient in front of you, not the lung sound alone.</p>
      <div class="warn"><h3>Oxygen in COPD</h3><p>For long-standing COPD, start at 2 L/min and go up by 1 until the patient improves. Aim for 88 to 92%. In severe distress, give more. If breathing slows and the patient becomes drowsy, ventilate.</p></div>` },

    { id: 'asthma', h: 'Asthma', html: `
      <p>A quiet chest in a bad asthma attack is worse than a loud one.</p>
      ${fig('respiratory/asthma', 'Open bronchiole beside a narrowed one blocked with mucus', 'The airway tightens, swells and fills with mucus.', 'narrow')}
      <p>Getting air <b>out</b> is the problem. Expect wheezing as the patient breathes out. Triggers include infections, exercise, cold air, smoke, allergens and stress.</p>
      <ul><li>Oxygen, sitting up, and a bronchodilator.</li>
      <li>If the wheezing fades and the patient looks <b>worse</b>, almost no air is moving.</li>
      <li>If you must ventilate, use slow, gentle breaths, about 10 a minute, with time to breathe out.</li>
      <li><b>Status asthmaticus</b> is a long attack that bronchodilators do not break. Transport at once.</li></ul>
      <p><b>Hives, swelling or low blood pressure with the wheezing?</b> That is anaphylaxis. Give epinephrine first.</p>` },

    { id: 'sudden', h: 'Sudden shortness of breath', html: `
      ${fig('respiratory/embolus', 'A clot traveling from the leg to the pulmonary artery', 'Pulmonary embolism: a clot, often from a leg, blocks blood flow to the lung.', 'narrow')}
      <div class="pair">
      ${fig('respiratory/pneumothorax', 'A collapsed lung with air in the pleural space', 'Pneumothorax: air around the lung.')}
      ${fig('respiratory/effusion', 'Fluid collected at the base of both lungs', 'Pleural effusion: fluid around the lung.')}
      </div>
      <div class="tw"><table style="min-width:680px"><thead><tr><th>Problem</th><th>Who</th><th>Clues</th><th>Care</th></tr></thead><tbody>
      <tr><th>Pulmonary embolism</th><td>Recent surgery, bed rest, pregnancy, cancer</td><td>Sudden, sharp pain, fast pulse, low SpO₂, coughs blood. <b>Lungs often clear</b></td><td>Oxygen, comfort, rapid transport</td></tr>
      <tr><th>Spontaneous pneumothorax</th><td>Tall, thin young men; COPD or asthma</td><td>Sudden one-sided stabbing pain, <b>weak sounds on that side</b></td><td>Oxygen, transport, watch for shock. No CPAP</td></tr>
      <tr><th>Pleural effusion</th><td>Cancer, infection, heart failure</td><td>Weak sounds where the fluid is, better sitting up</td><td>Oxygen, sit up, transport</td></tr>
      <tr><th>Blocked airway</th><td>Small child, or anyone eating</td><td>Cannot make noise</td><td>Clear it first</td></tr></tbody></table></div>` },

    { id: 'infection', h: 'Airway and lung infections', html: `
      <div class="pair">
      ${fig('respiratory/croup', 'Side view of a child with a swollen pharynx, larynx and trachea', 'Croup: the throat, voice box and windpipe all swell.')}
      ${fig('respiratory/epiglottitis', 'Side view of a child with a swollen epiglottis', 'Epiglottitis: the epiglottis itself swells.')}
      </div>
      <div class="tw"><table style="min-width:560px"><thead><tr><th></th><th>Croup</th><th>Epiglottitis</th></tr></thead><tbody>
      <tr><th>Age</th><td>6 months to 3 years</td><td>Any age, now often adults</td></tr>
      <tr><th>Onset</th><td>Days, after a cold</td><td>Sudden</td></tr>
      <tr><th>Fever</th><td>Low</td><td>High</td></tr>
      <tr><th>Clues</th><td><b>Barking cough</b>, stridor</td><td><b>Drooling</b>, very sore throat, tripod, little cough</td></tr>
      <tr><th>Care</th><td>Humidified oxygen, keep calm. No bronchodilator</td><td>High-concentration oxygen, keep calm and upright, <b>nothing in the mouth</b></td></tr></tbody></table></div>
      <ul><li><b>RSV and bronchiolitis:</b> infants. Wheezing, mucus, poor feeding. Oxygen, suction, and watch for dehydration.</li>
      <li><b>Pneumonia:</b> fever, wet cough, sharp pain, crackles in one area. Older adults may only be confused.</li>
      <li><b>Pertussis:</b> fits of coughing, then a “whoop”.</li>
      <li><b>Tuberculosis:</b> weeks of cough, night sweats, weight loss. <b>N95 for you</b>, surgical mask for the patient if tolerated.</li></ul>` },

    { id: 'other', h: 'Hyperventilation, gases and cystic fibrosis', html: `
      <ul><li><b>Hyperventilation:</b> tingling, cramped hands and dizziness. Coach slow breathing and give oxygen if that fails. A clot, high blood sugar or an overdose can look the same, so transport. <b>No paper bag.</b></li>
      <li><b>Carbon monoxide:</b> headache, nausea and “flu” in several people in one building. Leave first. Give high-concentration oxygen, <b>even if the SpO₂ reads 100%</b>.</li>
      <li><b>Chemicals:</b> trained responders decontaminate the patient before you touch them.</li>
      <li><b>Cystic fibrosis:</b> thick mucus and repeated infections from childhood. Suction and oxygen.</li></ul>` },

    { id: 'medical', h: 'The medical patient and infection', html: `
      <p>With illness, the <b>history</b> tells you most. Find the nature of illness, then ask SAMPLE and OPQRST. Bring the patient’s medicines. Avoid tunnel vision: the frequent caller may be truly sick today.</p>
      <p><b>Rapid transport:</b> altered mental status, airway or breathing trouble, poor circulation.</p>
      <div class="tw"><table><thead><tr><th>Disease</th><th>Spreads by</th><th>Protect yourself</th></tr></thead><tbody>
      <tr><th>HIV</th><td>Blood and body fluids</td><td>Gloves. Low risk at work</td></tr>
      <tr><th>Hepatitis A</th><td>Contaminated food or stool</td><td>Gloves, hand washing, vaccine</td></tr>
      <tr><th>Hepatitis B</th><td>Blood. Easier to catch than HIV</td><td>Gloves, <b>vaccine</b></td></tr>
      <tr><th>Hepatitis C</th><td>Blood</td><td>Gloves. No vaccine</td></tr>
      <tr><th>Meningitis</th><td>Droplets (meningococcal form)</td><td>Gloves and mask. Report the exposure</td></tr>
      <tr><th>Tuberculosis, COVID-19</th><td>Air and droplets</td><td>N95, gloves, eye protection</td></tr>
      <tr><th>MRSA</th><td>Unwashed hands, broken skin</td><td>Gloves, hand washing</td></tr></tbody></table></div>
      <p>An <b>epidemic</b> is more cases than expected. A <b>pandemic</b> is worldwide. Ask anyone with a fever about recent travel.</p>` }
  ]
});
