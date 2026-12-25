addNotes('assessment', {
  sections: [
    { id: 'order', h: 'The five steps', html: `
      <div class="tw"><table style="min-width:640px"><thead><tr><th>Step</th><th>Question to answer</th><th>What you do</th></tr></thead><tbody>
      <tr><th>1. Scene size-up</th><td>Is it safe, and what happened?</td><td>Safety, cause of the call, precautions, number of patients, more help</td></tr>
      <tr><th>2. Primary assessment</th><td>What could kill this patient now?</td><td>Find it, fix it, decide on transport</td></tr>
      <tr><th>3. History</th><td>What is the story?</td><td>OPQRST and SAMPLE</td></tr>
      <tr><th>4. Secondary assessment</th><td>What else is wrong?</td><td>Physical exam and vital signs</td></tr>
      <tr><th>5. Reassessment</th><td>Better or worse?</td><td>Repeat the primary, vital signs and treatments</td></tr></tbody></table></div>
      <p><b>Stuck between two answers?</b> Choose the one that comes first in this order. A life threat beats a history question every time.</p>` },

    { id: 'scene', h: 'Scene size-up', html: `
      <ol><li><b>Safety.</b> You, your partner, then patients and bystanders. If violence is possible, wait nearby for police.</li>
      <li><b>Mechanism of injury</b> (trauma) or <b>nature of illness</b> (medical).</li>
      <li><b>Standard precautions.</b> Gloves and eye protection at minimum, before contact.</li>
      <li><b>Number of patients.</b> More than you can handle? Call for help and start incident command, then triage.</li>
      <li><b>More resources.</b> ALS, fire, police, rescue, helicopter.</li></ol>
      <div class="warn"><h3>Several people with the same symptoms</h3><p>Think poison in the air, such as carbon monoxide. Get out and call for help.</p></div>
      <h3>When to restrict spinal motion after blunt trauma</h3>
      <ul><li>Pain or tenderness in the neck or back, or a deformed spine</li><li>Numbness, tingling, weakness or paralysis</li><li>Altered mental status, or drugs or alcohol</li><li>Cannot communicate</li><li>Another injury so painful that it distracts the patient</li></ul>` },

    { id: 'primary', h: 'Primary assessment', html: `
      <p>This step finds and treats what will kill the patient now. Fix each problem before you move on. Assist ventilation if breathing is <b>under 8</b>, <b>over 28 with distress</b>, or too shallow.</p>
      <div class="tw"><table style="min-width:640px"><thead><tr><th>Step</th><th>Look for</th><th>Fix it now</th></tr></thead><tbody>
      <tr><th>General impression</th><td>Age, position, distress, chief complaint</td><td></td></tr>
      <tr><th>Severe bleeding</th><td>Spurting or pooling blood</td><td>Direct pressure, then a tourniquet</td></tr>
      <tr><th>Mental status</th><td>AVPU, then orientation</td><td>Protect the airway and the spine</td></tr>
      <tr><th>Airway</th><td>Talking means open. Snoring, gurgling or stridor means trouble</td><td>Position, suction, adjunct</td></tr>
      <tr><th>Breathing</th><td>Rate, depth, effort, SpO₂</td><td>Oxygen, or bag-mask if inadequate</td></tr>
      <tr><th>Circulation</th><td>Pulse, skin, bleeding</td><td>CPR, control bleeding, treat shock</td></tr>
      <tr><th>Transport decision</th><td>High priority or not</td><td>Leave now, or stay and assess</td></tr></tbody></table></div>
      <h3>High priority: go now</h3>
      <p>Unresponsive or altered, trouble breathing, bleeding you cannot control, severe chest pain, pale skin or poor perfusion, complicated childbirth, severe pain anywhere.</p>` },

    { id: 'mental', h: 'Mental status', html: `
      <p>The Glasgow Coma Scale (GCS) runs from <b>3 to 15</b>.</p>
      <div class="pair"><div><h3>AVPU</h3><ul><li><b>A</b>wake and alert</li><li><b>V</b>erbal: responds to voice</li><li><b>P</b>ain: responds only to pain</li><li><b>U</b>nresponsive</li></ul>
      <p>If alert, ask person, place, time and event.</p></div>
      ${fig('assessment/pain', 'A gloved hand pinching the trapezius muscle at the shoulder', 'To test pain, pinch the trapezius, or press up on the bone under the eyebrow.')}</div>
      <h3>Glasgow Coma Scale</h3>
      <div class="tw"><table style="min-width:640px"><thead><tr><th>Score</th><th>Eyes (4)</th><th>Verbal (5)</th><th>Motor (6)</th></tr></thead><tbody>
      <tr><th>6</th><td></td><td></td><td>Obeys commands</td></tr>
      <tr><th>5</th><td></td><td>Oriented</td><td>Localizes: reaches for the pain</td></tr>
      <tr><th>4</th><td>Open on their own</td><td>Confused</td><td>Withdraws: pulls away</td></tr>
      <tr><th>3</th><td>To sound</td><td>Wrong words</td><td>Abnormal flexion: arms bend in</td></tr>
      <tr><th>2</th><td>To pressure</td><td>Sounds only</td><td>Abnormal extension: arms go straight</td></tr>
      <tr><th>1</th><td>None</td><td>None</td><td>None</td></tr></tbody></table></div>
      <p><b>13 to 15</b> mild. <b>9 to 12</b> moderate. <b>8 or less</b> severe.</p>` },

    { id: 'circulation', h: 'Pulse and skin', html: `
      <div class="trio">${fig('assessment/pulse-radial', 'Fingers on the radial pulse at the wrist', 'Awake: radial.')}${fig('assessment/pulse-carotid', 'Fingers on the carotid pulse in the neck', 'Unresponsive: carotid.')}${fig('assessment/pulse-brachial', 'Fingers on the brachial pulse of an infant', 'Under 1 year: brachial.')}</div>
      <div class="tw"><table><thead><tr><th>Skin</th><th>Think of</th></tr></thead><tbody>
      <tr><th>Pale, cool, clammy</th><td>Shock</td></tr>
      <tr><th>Blue (cyanosis)</th><td>Low oxygen</td></tr>
      <tr><th>Flushed, hot</th><td>Fever, heat stroke, high blood pressure</td></tr>
      <tr><th>Yellow (jaundice)</th><td>Liver disease</td></tr></tbody></table></div>
      <p>On dark skin, check the nail beds, lips, inside of the mouth, palms and inner eyelids.</p>
      <div class="pair">${fig('assessment/refill-1', 'Finger pressing a fingernail', 'Press until the nail turns white.')}${fig('assessment/refill-2', 'The nail after release', 'Color should return within 2 seconds.')}</div>
      <p>Capillary refill is most reliable in children. Cold and age slow it.</p>` },

    { id: 'rapid', h: 'Rapid head-to-toe exam', html: `
      <p>For trauma or unresponsive patients. Finish within 90 seconds.</p>
      ${steps([['assessment/rapid-1', 'EMTs checking the head while holding the spine still', 'Head, while your partner holds the spine still.'], ['assessment/rapid-2', 'Checking the neck', 'Neck: bulging veins, shifted trachea.'], ['assessment/rapid-3', 'Checking the chest', 'Chest: equal rise. Listen on both sides.'], ['assessment/rapid-4', 'Checking the abdomen', 'Abdomen: firm, tender or swollen.'], ['assessment/rapid-5', 'Checking the pelvis', 'Pelvis: press gently once. Stop if it hurts.'], ['assessment/rapid-6', 'Checking an arm', 'All limbs: pulse, movement, feeling.'], ['assessment/rapid-7', 'Rolling the patient to check the back', 'Back: roll as one unit.']])}
      <p><b>DCAP-BTLS:</b> deformities, contusions, abrasions, punctures, burns, tenderness, lacerations, swelling.</p>` },

    { id: 'history', h: 'History', html: `
      <p>A <b>sign</b> is something you can see or measure. A <b>symptom</b> is something the patient tells you.</p>
      <div class="pair"><div><h3>OPQRST: about the pain</h3><ul><li><b>O</b>nset: what were you doing?</li><li><b>P</b>rovokes or relieves</li><li><b>Q</b>uality: describe it</li><li><b>R</b>egion and radiation</li><li><b>S</b>everity, 0 to 10</li><li><b>T</b>iming: since when?</li></ul></div>
      <div><h3>SAMPLE: about the patient</h3><ul><li><b>S</b>igns and symptoms</li><li><b>A</b>llergies</li><li><b>M</b>edications</li><li><b>P</b>ast medical history</li><li><b>L</b>ast oral intake</li><li><b>E</b>vents leading up to it</li></ul></div></div>
      <ul><li>Ask open questions: “What does it feel like?” Use yes or no questions if they are short of breath.</li>
      <li>A <b>pertinent negative</b> is a symptom you would expect but the patient denies, such as chest pain without shortness of breath.</li>
      <li>Unresponsive patient: ask family, and look for medicines and medical jewelry.</li>
      <li>Ask about drugs, pregnancy or abuse in private and without judgment.</li>
      <li>Hearing loss: face the patient, speak slowly, or write.</li></ul>` },

    { id: 'vitals', h: 'Vital signs', html: `
      <div class="tw"><table><thead><tr><th>Adult</th><th>Normal</th><th>Low is called</th><th>High is called</th></tr></thead><tbody>
      <tr><th>Breathing</th><td>12 to 20</td><td>Bradypnea</td><td>Tachypnea</td></tr>
      <tr><th>Pulse</th><td>60 to 100</td><td>Bradycardia</td><td>Tachycardia</td></tr>
      <tr><th>Systolic</th><td>90 to 120</td><td>Hypotension</td><td>Hypertension</td></tr>
      <tr><th>SpO₂</th><td>94 to 99%</td><td>Hypoxemia</td><td></td></tr></tbody></table></div>
      <p>For children, see <a href="#/notes/pediatrics/vitals">vital signs by age</a>.</p>
      <p><b>Breathing:</b> count for 30 seconds and double it. Do not tell the patient, or the rate will change.</p>
      <h3>Take a blood pressure</h3>
      ${steps([['assessment/bp-1', 'Cuff being wrapped around the upper arm', 'Lower edge 1 inch above the elbow crease. Avoid an arm with a dialysis fistula, a central line, or injury, or on the side of a mastectomy.'], ['assessment/bp-2', 'Feeling the brachial pulse with the arm supported', 'Arm at heart level. Feel the brachial pulse.'], ['assessment/bp-3', 'Stethoscope over the brachial artery', 'Stethoscope over the artery.'], ['assessment/bp-4', 'Pumping the cuff', 'Pump 30 mm Hg past the last sound. Release slowly. First sound is systolic, last is diastolic.']])}
      <p><b>Too noisy?</b> Feel the radial pulse instead. The number where it returns is the systolic. Record it as “120/P”.</p>
      <p><b>Wrong cuff size:</b> too small reads high, too large reads low.</p>
      ${fig('assessment/oximeter', 'Pulse oximeter on a finger', 'Do not trust the oximeter with cold hands, poor perfusion, dark nail polish or carbon monoxide.', 'narrow')}` },

    { id: 'lungs', h: 'Breath sounds', html: `
      ${fig('assessment/sounds', 'Where to place the stethoscope on the front and back of the chest', 'Listen on bare skin. Compare left with right, top to bottom.')}
      <div class="tw"><table><thead><tr><th>Sound</th><th>What it means</th></tr></thead><tbody>
      <tr><th>Snoring</th><td>Tongue blocking the upper airway</td></tr>
      <tr><th>Gurgling</th><td>Fluid in the upper airway. Suction</td></tr>
      <tr><th>Stridor</th><td>High pitched, on breathing in. Upper airway is narrow</td></tr>
      <tr><th>Wheezes</th><td>Whistling, mostly on breathing out. Lower airways are narrow</td></tr>
      <tr><th>Crackles</th><td>Fluid in the small airways and alveoli</td></tr>
      <tr><th>Rhonchi</th><td>Low rattle. Mucus in the large airways</td></tr>
      <tr><th>Absent on one side</th><td>Collapsed lung, or fluid or blood around it</td></tr></tbody></table></div>` },

    { id: 'pupils', h: 'Pupils', html: `
      <div class="trio plain">${fig('assessment/pupil-small', 'Two small pupils', 'Small: opioids, bright light.')}${fig('assessment/pupil-large', 'Two large pupils', 'Large: low oxygen, stimulants, dim light.')}${fig('assessment/pupil-unequal', 'One pupil larger than the other', 'Unequal: brain injury or stroke.')}</div>
      <p><b>PERRL:</b> pupils equal, round, regular in size, react to light.</p>
      <p>A few healthy people have unequal pupils. If the patient is alert, ask whether it is normal for them.</p>` },

    { id: 'reassess', h: 'Reassessment', html: `
      <div class="pair"><div><h3>Unstable</h3><p>Every <b>5 minutes</b></p></div><div><h3>Stable</h3><p>Every <b>15 minutes</b></p></div></div>
      <ol><li>Repeat the primary assessment</li><li>Vital signs: look for the trend</li><li>Chief complaint: better or worse?</li><li>Check what you did: oxygen flowing, splint snug, bleeding stopped</li><li>Treat anything new, and write it down</li></ol>` }
  ]
});
