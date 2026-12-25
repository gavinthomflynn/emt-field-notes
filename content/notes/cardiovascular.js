addNotes('cardiovascular', {
  sections: [
    { id: 'heart', h: 'How the heart works', html: `
      ${fig('cardiovascular/flow', 'Two heart drawings showing oxygen-poor blood through the right side and oxygen-rich blood through the left side', 'Right side sends blood to the lungs. Left side sends blood to the body.', 'narrow')}
      <p><b>Path of blood:</b> venae cavae, right atrium, right ventricle, pulmonary artery, lungs, pulmonary veins, left atrium, left ventricle, aorta.</p>
      ${fig('cardiovascular/conduction', 'The electrical conduction system of the heart', 'The signal starts in the SA node, pauses at the AV node, then spreads through the ventricles.', 'narrow')}
      <ul><li><b>Cardiac output</b> = heart rate × stroke volume.</li>
      <li>The <b>coronary arteries</b> feed the heart muscle itself. They start at the base of the aorta.</li>
      <li>A heart that beats too fast has no time to fill, so output falls.</li></ul>` },

    { id: 'acs', h: 'Angina and heart attack', html: `
      <p>Older people, women and people with diabetes may have <b>no chest pain</b>. Look for weakness, nausea, sweating or shortness of breath.</p>
      <div class="pair">${fig('cardiovascular/plaque', 'A normal artery beside one narrowed by plaque', 'Plaque narrows the artery.')}${fig('cardiovascular/infarct', 'A clot in a coronary artery with damaged heart muscle beyond it', 'A clot blocks it, and the muscle beyond dies.')}</div>
      <div class="tw"><table><thead><tr><th></th><th>Angina</th><th>Heart attack (AMI)</th></tr></thead><tbody>
      <tr><th>What is wrong</th><td>Heart needs more oxygen than it gets</td><td>Heart muscle is dying</td></tr>
      <tr><th>Starts with</th><td>Usually exertion or stress</td><td>Anything, even sleep</td></tr>
      <tr><th>Lasts</th><td>3 to 8 minutes, rarely over 15</td><td>30 minutes to several hours</td></tr>
      <tr><th>Rest or nitroglycerin</th><td>Usually relieves it</td><td>May not relieve it</td></tr></tbody></table></div>
      <p><b>Unstable angina</b> comes on without extra effort. Treat it as a heart attack.</p>
      <h3>Signs of a heart attack</h3>
      <ul><li>Crushing or squeezing pressure that does <b>not</b> change with each breath</li>
      <li>Pain in the jaw, arm, back, neck or upper belly</li>
      <li>Sudden weakness, nausea, sweating, shortness of breath, fainting</li>
      <li>Gray, cool, sweaty skin and a feeling of doom</li></ul>
      <p>Pulse and blood pressure can be high, low or normal.</p>
      <p><b>Time is muscle.</b> Cells begin to die about 30 minutes after the blockage. After 4 to 6 hours, over 90% are dead.</p>
      <p>Three things can follow: sudden death, cardiogenic shock and heart failure.</p>` },

    { id: 'care', h: 'Treat chest pain', html: `
      <p>Treat every chest pain as a <b>heart attack until proven otherwise</b>. Before aspirin, ask about allergy and bleeding. Before nitroglycerin, ask everyone about erectile dysfunction drugs. One nitroglycerin dose is <b>0.4 mg</b> under the tongue, up to 3 doses, 5 minutes apart.</p>
      <ol><li>Let the patient sit up. No walking. Loosen tight clothing.</li>
      <li>Oxygen if SpO₂ is under 90%, or for shortness of breath or shock.</li>
      <li>Aspirin 324 mg, chewed.</li>
      <li>Help with prescribed nitroglycerin.</li>
      <li>12-lead ECG if you are trained, within 10 minutes of contact.</li>
      <li>Transport early and gently. Recheck vital signs every 5 minutes.</li></ol>
      <h3>Give nitroglycerin</h3>
      ${steps([['cardiovascular/ntg-1', 'EMT taking a seated patient’s blood pressure', 'Take a blood pressure first.'], ['cardiovascular/ntg-2', 'Gloved hands checking the label on a medicine bottle', 'Check the name, dose, expiration date and last dose. Wear gloves, because it passes through your skin.'], ['cardiovascular/ntg-3', 'Medicine placed under the patient’s tongue', 'Under the tongue. No chewing or swallowing.'], ['cardiovascular/ntg-4', 'EMT rechecking blood pressure', 'Recheck pressure and pain within 5 minutes, before any repeat.']])}
      <div class="critical"><h3>Do not give nitroglycerin</h3><ul><li>Systolic under 90</li><li>Erectile dysfunction drug in the last 24 to 48 hours: sildenafil, tadalafil, vardenafil, avanafil</li><li>Head injury</li><li>Three doses already taken, including before you arrived</li></ul></div>
      <div class="conflict"><h3>Lowest systolic for nitroglycerin</h3>
      <p><b>On the exam:</b> do not give it under 90.</p>
      <p class="other">You may also see 100. A pulse under 50 or over 100 can also be a reason not to give it.</p>
      <h3>Aspirin dose</h3>
      <p><b>On the exam:</b> 324 mg, chewed.</p>
      <p class="other">The accepted range is 162 to 324 mg.</p></div>
      <p>See the <a href="#/drugs">drug table</a>.</p>` },

    { id: 'failure', h: 'Heart failure', html: `
      <div class="tw"><table><thead><tr><th></th><th>Left side fails</th><th>Right side fails</th></tr></thead><tbody>
      <tr><th>Blood backs up into</th><td>Lungs</td><td>Body</td></tr>
      <tr><th>You see</th><td>Shortness of breath, crackles, pink frothy sputum, worse lying flat</td><td>Swollen ankles, bulging neck veins</td></tr>
      <tr><th>Common cause</th><td>Heart attack, long-term high blood pressure</td><td>Left-sided failure</td></tr></tbody></table></div>
      <p>Expect high blood pressure, a fast pulse, fast breathing, and pale or blue, sweaty skin.</p>
      <p><b>Treat:</b> sit upright with legs down, oxygen, CPAP, and prescribed nitroglycerin if protocol allows and the pressure is high enough. If breathing fails, use a bag-mask.</p>` },

    { id: 'shock', h: 'Cardiogenic shock', html: `
      <p>The pump fails, usually after a large heart attack. Look for anxiety, cool clammy skin, a weak fast pulse, crackles, then low blood pressure.</p>
      <p><b>Treat:</b> comfortable position (flat if the pressure is low and they can breathe), oxygen, assist ventilation, keep warm, transport promptly. <b>No nitroglycerin.</b></p>
      <p>Compare all types in <a href="#/notes/shock/types">Shock</a>.</p>` },

    { id: 'pressure', h: 'Hypertensive emergency and aortic aneurysm', html: `
      <p><b>Hypertensive emergency:</b> systolic over 180, or diastolic over 120, with organ damage. Look for sudden severe headache, bounding pulse, ringing ears, nosebleed, nausea or confusion. Raise the head, transport fast, consider ALS.</p>
      <div class="tw"><table><thead><tr><th></th><th>Heart attack</th><th>Dissecting aortic aneurysm</th></tr></thead><tbody>
      <tr><th>Start</th><td>Gradual, with other symptoms</td><td><b>Abrupt</b>, without other symptoms</td></tr>
      <tr><th>Feels like</th><td>Pressure, tightness</td><td><b>Sharp or tearing</b></td></tr>
      <tr><th>Severity</th><td>Builds with time</td><td>Worst from the start</td></tr>
      <tr><th>Timing</th><td>May come and go</td><td>Does not let up</td></tr>
      <tr><th>Where</th><td>Behind the breastbone, rarely the back</td><td>May be the back, between the shoulder blades</td></tr>
      <tr><th>Pulses</th><td>Equal</td><td>May differ between arms, or be weak in a leg</td></tr></tbody></table></div>
      <p>Take the blood pressure in both arms.</p>` },

    { id: 'rhythms', h: 'Rhythms to know', html: `
      <p>Do not put an AED on a patient who has a pulse.</p>
      <div class="tw"><table><thead><tr><th>Rhythm</th><th>What it is</th><th>AED</th></tr></thead><tbody>
      <tr><th>Ventricular fibrillation</th><td>Quivering, no blood pumped</td><td><b>Shock</b></td></tr>
      <tr><th>Pulseless ventricular tachycardia</th><td>Very fast, 150 to 200</td><td><b>Shock</b></td></tr>
      <tr><th>Asystole</th><td>No electrical activity</td><td>No shock, CPR</td></tr>
      <tr><th>Pulseless electrical activity</th><td>Organized signal, no pulse</td><td>No shock, CPR</td></tr></tbody></table></div>
      <p>Without CPR, survival falls about <b>7 to 10%</b> each minute until the shock.</p>
      <p>A brief seizure at the moment of collapse can be cardiac arrest. Check for a pulse.</p>` },

    { id: 'ecg', h: 'Place ECG electrodes', html: `
      <div class="pair">${fig('cardiovascular/limb', 'Limb electrodes: white on the right shoulder, black left shoulder, green right lower, red left lower', 'Limb leads.')}${fig('cardiovascular/twelve', 'Twelve-lead placement with V1 to V6 across the left chest', '12-lead placement.')}</div>
      <p><b>Memory aid:</b> white on the right. Smoke (black) over fire (red) on the left.</p>
      <p>Shave or dry the skin if needed. Keep the patient still. Movement makes false waves, called artifact.</p>` },

    { id: 'devices', h: 'Heart devices', html: `
      <div class="pair">${fig('cardiovascular/pacemaker', 'A pacemaker', 'Pacemaker. Keeps the heart from beating too slowly.')}${fig('cardiovascular/icd', 'Chest x-ray showing an implanted defibrillator', 'Implanted defibrillator. Shocks a lethal rhythm by itself.')}</div>
      <div class="tw"><table><thead><tr><th>Device</th><th>What you do</th></tr></thead><tbody>
      <tr><th>Pacemaker</th><td>Pad 1 inch away. If it fails, the patient may be dizzy or weak with a slow pulse: transport</td></tr>
      <tr><th>Implanted defibrillator</th><td>Pad 1 inch away. Its shocks will not hurt you</td></tr>
      <tr><th>Defibrillator vest</th><td>Its shocks <b>can</b> hurt you. Stand clear when it warns. Leave it on during CPR unless it gets in the way</td></tr>
      <tr><th>LVAD (left ventricular assist device)</th><td>The patient may have <b>no pulse you can feel</b>. Judge by skin, breathing and mental status. Call the number on the device. Bring all batteries</td></tr></tbody></table></div>` },

    { id: 'arrest', h: 'Cardiac arrest during transport', html: `
      <ol><li>Check for a pulse.</li><li>Stop the vehicle.</li><li>Start CPR.</li><li>Call for help.</li><li>Attach the AED, analyze and shock if advised.</li><li>Resume compressions and follow protocol.</li></ol>
      <p>See <a href="#/notes/bls/numbers">BLS resuscitation</a> for the numbers.</p>` }
  ]
});
