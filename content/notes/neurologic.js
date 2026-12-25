addNotes('neurologic', {
  sections: [
    { id: 'stroke', h: 'Kinds of stroke', html: `
      <p>A stroke weakens the <b>opposite side</b> of the body.</p>
      <div class="pair">${fig('neurologic/ischemic', 'A clot blocking an artery in the brain', 'Ischemic stroke: a clot blocks an artery.')}${fig('neurologic/embolus', 'A clot traveling from the heart to the brain', 'The clot can come from the heart, often with atrial fibrillation.')}</div>
      <div class="tw"><table style="min-width:640px"><thead><tr><th></th><th>Ischemic</th><th>Hemorrhagic</th><th>TIA (transient ischemic attack)</th></tr></thead><tbody>
      <tr><th>Cause</th><td>Clot blocks an artery</td><td>Artery bursts</td><td>Brief blockage that clears</td></tr>
      <tr><th>How common</th><td>87%</td><td>13%</td><td>About 1 in 3 go on to have a stroke</td></tr>
      <tr><th>Clues</th><td>Weakness on one side, trouble speaking</td><td>Sudden severe headache, vomiting, very high pressure, quick decline</td><td>Same signs, gone within 24 hours</td></tr>
      <tr><th>You</th><td colspan="3">You cannot tell them apart in the field. <b>Transport all three as a stroke.</b></td></tr></tbody></table></div>
      <h3>Which side?</h3>
      <div class="tw"><table><thead><tr><th>Left brain</th><th>Right brain</th></tr></thead><tbody>
      <tr><td>Right side weak</td><td>Left side weak</td></tr>
      <tr><td>Trouble producing or understanding speech (aphasia)</td><td>Speech slurred. May not notice the weak side at all (neglect)</td></tr></tbody></table></div>` },

    { id: 'befast', h: 'Test for a stroke', html: `
      <div class="tw"><table><thead><tr><th>BE-FAST</th><th>Do</th><th>Abnormal</th></tr></thead><tbody>
      <tr><th>Balance</th><td>Ask about walking</td><td>Sudden loss of balance</td></tr>
      <tr><th>Eyes</th><td>Ask about sight</td><td>Double vision, or part of sight lost</td></tr>
      <tr><th>Face</th><td>Smile and show the teeth</td><td>One side droops</td></tr>
      <tr><th>Arms</th><td>Eyes closed, arms out, palms up, 10 seconds</td><td>One arm drifts down</td></tr>
      <tr><th>Speech</th><td>“You can’t teach an old dog new tricks”</td><td>Slurred, wrong words or none</td></tr>
      <tr><th>Time</th><td>When were they last well?</td><td>Write down the clock time</td></tr></tbody></table></div>
      <p>The <b>Cincinnati scale</b> uses face, arms and speech. One abnormal finding is enough to suspect a stroke.</p>
      <p>Woke up with symptoms? The time that counts is when they went to bed well, not when they woke.</p>
      <h3>Looks like a stroke, but may not be</h3>
      <ul><li><b>Low blood glucose</b></li><li>The period after a seizure</li><li>Bleeding inside the skull after an injury</li></ul>` },

    { id: 'strokecare', h: 'Treat a stroke', html: `
      <p>The last known well time decides the treatment.</p>
      <ol><li>Protect the airway. Suction. Swallowing may fail, so <b>nothing by mouth</b>.</li>
      <li>Oxygen only if SpO₂ is under 94% or breathing is difficult.</li>
      <li>Check blood glucose.</li>
      <li>Do the stroke scale and get the last known well time.</li>
      <li>Leave quickly. Call the stroke center early.</li>
      <li>Protect the weak arm and leg during moves. Repeat the exam on the way.</li></ol>
      <p><b>Why the rush?</b> Clot-dissolving medicine is given within 4.5 hours. Some clots can be removed up to 24 hours after the patient was last well.</p>
      <p>Bring a family member, or a phone number, to confirm the time and medicines. Ask about blood thinners.</p>
      <p>A patient who cannot speak may still understand everything. Keep explaining what you do.</p>` },

    { id: 'seizure', h: 'Seizures', html: `
      <p>Protect the patient from harm. Do not restrain them.</p>
      <div class="tw"><table><thead><tr><th>Type</th><th>What you see</th></tr></thead><tbody>
      <tr><th>Generalized motor (tonic-clonic)</th><td>Unresponsive, whole body stiffens and jerks. May lose bladder control</td></tr>
      <tr><th>Absence</th><td>Blank stare for seconds, often in a child</td></tr>
      <tr><th>Focal, aware</th><td>One part twitches, or odd smells or sights. Awake</td></tr>
      <tr><th>Focal, impaired awareness</th><td>Confused, lip smacking, repeated movements</td></tr></tbody></table></div>
      <p>An <b>aura</b> is a warning before it starts, such as a smell or flashing light.</p>
      <p>The <b>postictal state</b> is the 5 to 30 minutes or more afterward: tired, confused, sometimes combative, slowly improving.</p>
      <div class="pair"><div><h3>During</h3><ul><li>Move hard objects away</li><li>Pad the head</li><li>Do not hold them down</li><li>Nothing in the mouth</li><li>Time it</li></ul></div>
      <div><h3>After</h3><ul><li>Open the airway, suction</li><li>Recovery position if no spinal injury</li><li>Oxygen. Bag-mask if breathing is poor</li><li>Check glucose</li><li>Look for injuries</li></ul></div></div>
      <div class="critical"><h3>Status epilepticus</h3><p>A seizure that lasts over 5 minutes, or seizures that repeat without waking in between. Call ALS. An older definition says 30 minutes, but never wait that long.</p></div>
      <p><b>Common causes:</b> missed epilepsy medicine, low glucose, low oxygen, head injury, stroke, infection, alcohol withdrawal, overdose, and fever in children. In late pregnancy, think <a href="#/notes/obstetrics/pressure">eclampsia</a>.</p>
      <h3>Seizure or fainting?</h3>
      <div class="tw"><table><thead><tr><th></th><th>Seizure</th><th>Fainting (syncope)</th></tr></thead><tbody>
      <tr><th>Position before</th><td>Any</td><td>Usually standing</td></tr>
      <tr><th>Afterward</th><td>Confused for minutes</td><td>Clear quickly</td></tr></tbody></table></div>` },

    { id: 'altered', h: 'Altered mental status', html: `
      ${fig('neurologic/recovery', 'EMT opening and clearing the airway of an unresponsive patient', 'Airway first, cause second.')}
      <h3>AEIOU TIPS: possible causes</h3>
      <div class="tw"><table><tbody>
      <tr><th>A</th><td>Alcohol</td><th>T</th><td>Trauma, temperature</td></tr>
      <tr><th>E</th><td>Epilepsy, endocrine, electrolytes</td><th>I</th><td>Infection</td></tr>
      <tr><th>I</th><td>Insulin</td><th>P</th><td>Poisoning, psychogenic</td></tr>
      <tr><th>O</th><td>Opioids and other drugs</td><th>S</th><td>Shock, stroke, seizure, syncope</td></tr>
      <tr><th>U</th><td>Uremia (kidney failure)</td><th></th><td></td></tr></tbody></table></div>
      <div class="tw"><table><thead><tr><th></th><th>Stroke</th><th>Low blood glucose</th></tr></thead><tbody>
      <tr><th>Mental status</th><td>May be alert</td><td>Almost always altered</td></tr>
      <tr><th>Weakness</th><td>One side</td><td>Can also be one side</td></tr>
      <tr><th>How to tell</th><td colspan="2"><b>Check the glucose</b></td></tr></tbody></table></div>
      <p>Never assume that a person who seems drunk is only drunk. Look for low glucose, head injury and infection.</p>` },

    { id: 'headache', h: 'Headache', html: `
      <p>Fever, stiff neck and headache: think meningitis and <b>put on a mask</b>.</p>
      <div class="tw"><table><thead><tr><th>Type</th><th>Clues</th></tr></thead><tbody>
      <tr><th>Tension</th><td>Tight band around the head, no other signs</td></tr>
      <tr><th>Migraine</th><td>Throbbing, nausea, bothered by light and sound. May have flashing lights first</td></tr>
      <tr><th>Sinus</th><td>Face pain, worse when bending over</td></tr>
      <tr><th>Bleed in the brain</th><td>Sudden, worst ever, may vomit or pass out</td></tr>
      <tr><th>Meningitis</th><td>Fever, stiff neck, bothered by light</td></tr></tbody></table></div>
      <div class="warn"><h3>Red flags: treat as life threatening</h3><p>Sudden or worst ever. Age over 50. Fever or stiff neck. Weakness, vision change, seizure or altered mental status. Weak immune system.</p></div>
      <p>For migraine and meningitis, use a dark, quiet ambulance and avoid lights and siren when you can.</p>
      <p>Several people with headaches at the same address? Think <b>carbon monoxide</b> and leave.</p>` },

    { id: 'bleeds', h: 'Bleeding inside the skull', html: `
      ${fig('neurologic/bleeds', 'Epidural bleeding outside the dura and subdural bleeding beneath it', 'Top: epidural, from an artery. Bottom: subdural, from veins.', 'narrow')}
      <div class="tw"><table><thead><tr><th></th><th>Epidural</th><th>Subdural</th></tr></thead><tbody>
      <tr><th>Vessel</th><td>Artery</td><td>Vein</td></tr>
      <tr><th>Speed</th><td>Minutes to hours</td><td>May take days</td></tr>
      <tr><th>Classic story</th><td>Passes out, wakes up fine (lucid interval), then declines</td><td>Older person or heavy drinker, slowly confused after a fall</td></tr></tbody></table></div>
      <p>More in <a href="#/notes/head-spine/brain">Head and spine</a>.</p>` }
  ]
});
