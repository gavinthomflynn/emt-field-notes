addNotes('special', {
  sections: [
    { id: 'approach', h: 'Developmental disability', html: `
      <p>Ask the caregiver first: “What is different today?”</p>
      <p>Find out what is <b>normal for this patient</b>. The family or caregiver is the expert, and knows how the patient shows pain.</p>
      <div class="tw"><table style="min-width:640px"><thead><tr><th>Condition</th><th>Know this</th><th>What helps</th></tr></thead><tbody>
      <tr><th>Autism</th><td>May not feel or show pain as expected. May laugh or hum when in pain. Noise and touch can overwhelm</td><td>Dim lights, no siren if safe, one calm voice, short phrases, extra time. Show the exam on someone trusted. Begin at the feet. Keep comfort items</td></tr>
      <tr><th>Down syndrome</th><td>Large tongue, small mouth and nose, poor teeth. Many have heart, hearing or sight problems. About 15% have an unstable upper neck</td><td>Jaw thrust, nasal airway. Take care with the neck after trauma</td></tr>
      <tr><th>Earlier brain injury</th><td>Thinking, speech, movement or behavior may be changed</td><td>Ask about the usual state, soothing voice, explain each step</td></tr></tbody></table></div>` },

    { id: 'senses', h: 'Sight and hearing', html: `
      <div class="tw"><table><thead><tr><th>Blind or low vision</th><th>Deaf or hard of hearing</th></tr></thead><tbody>
      <tr><td>Say your name and introduce your partner</td><td>Face the patient, about 18 inches away, in good light</td></tr>
      <tr><td>Describe noises and what happens next</td><td>Speak clearly. <b>Do not shout.</b> Lower the pitch</td></tr>
      <tr><td>Offer your arm. Do not push or pull. Warn of steps</td><td>One person asks. Paper and pencil</td></tr>
      <tr><td>Bring glasses and cane</td><td>Help with the hearing aid. A whistle means it does not fit well</td></tr>
      <tr><td>Keep the service animal with the patient</td><td>Ask how they want to communicate. Call ahead for an interpreter</td></tr></tbody></table></div>
      <h3>Three useful signs</h3>
      <div class="trio plain">${fig('special/sick', 'EMT signing with one hand at the forehead and one at the stomach', 'Sick')}${fig('special/hurt', 'EMT signing with both index fingers pointing at each other', 'Hurt')}${fig('special/help', 'EMT signing with a fist on an open palm', 'Help')}</div>
      ${fig('special/dog', 'Woman walking with a guide dog in a harness', 'A service animal stays with the patient whenever possible.', 'narrow')}` },

    { id: 'physical', h: 'Physical disability and obesity', html: `
      <p>A disability of the body does not mean a disability of the mind. Speak to the patient. People with spina bifida often have a severe latex allergy.</p>
      <div class="tw"><table style="min-width:640px"><thead><tr><th>Condition</th><th>Know this</th><th>Care</th></tr></thead><tbody>
      <tr><th>Cerebral palsy</th><td>Poor muscle control, stiff limbs. The mind may be completely normal. About 25% have seizures</td><td>Watch the airway, suction ready, pad well, <b>never force a limb</b>, bring the wheelchair</td></tr>
      <tr><th>Spina bifida</th><td>Weak or paralyzed legs, no bladder control, shunt</td><td><b>Latex-free</b> equipment. Ask how to move them</td></tr>
      <tr><th>Paralysis</th><td>Cannot feel an injury, or feels light touch as pain</td><td>Gentle handling. Check tubes, catheter, ventilator</td></tr>
      <tr><th>Severe obesity (BMI 40 or more)</th><td>Harder to breathe when flat</td><td>Head up, extra help early, plan the way out, never lift by one limb, call ahead</td></tr></tbody></table></div>
      <p>Treat every patient with the same respect. Ask them how to move them best.</p>` },

    { id: 'airway', h: 'Trach tubes, oxygen and ventilators', html: `
      <p>Ventilator fails: <b>disconnect it</b> and bag through the trach tube.</p>
      ${fig('special/trach', 'Labeled drawing of a tracheostomy tube in the neck', 'A tracheostomy tube goes through the neck into the windpipe.')}
      <h3>Patient with a trach in trouble</h3>
      <div class="tw"><table><thead><tr><th>DOPE</th><th>Check</th></tr></thead><tbody>
      <tr><th>D</th><td>Displaced, dislodged or damaged tube</td></tr>
      <tr><th>O</th><td>Obstructed by mucus, blood or vomit</td></tr>
      <tr><th>P</th><td>Pneumothorax</td></tr>
      <tr><th>E</th><td>Equipment: kinked tubing, no power, empty oxygen</td></tr></tbody></table></div>
      <ol><li>Take the patient off the ventilator.</li><li>Breathing well alone: oxygen by collar, or a mask <b>over the stoma</b>.</li><li>Not breathing well: bag directly on the tube.</li><li>Hard to bag: oxygenate, then suction. No more than 10 seconds, 1 to 2 inches if you do not know the tube length. Do not force it.</li><li>Still blocked: the caregiver replaces the tube from the go bag. ALS.</li></ol>
      ${fig('special/mask', 'Oxygen mask placed over a tracheostomy', 'No trach collar? Use a face mask over the stoma.', 'narrow')}
      <p><b>Home oxygen:</b> ask why, how much, and what SpO₂ is normal for them. A concentrator needs electricity, a tank runs empty.</p>
      <p><b>Apnea monitor (infant):</b> bring it with you. It stores data.</p>` },

    { id: 'heart-devices', h: 'Heart devices', html: `
      <div class="tw"><table style="min-width:640px"><thead><tr><th>Device</th><th>Know this</th></tr></thead><tbody>
      <tr><th>Pacemaker, ICD</th><td>Lump under the skin of the chest. Do not place AED pads on it. Ask how many shocks it has given</td></tr>
      <tr><th>VAD (heart pump)</th><td>There may be no pulse and no normal blood pressure. Judge by alertness, skin and refill. Check connections and batteries. Call the VAD team number, ALS. Bring the <b>go bag</b>. No sign of perfusion: follow protocol, start CPR</td></tr>
      <tr><th>Defibrillator vest</th><td>Warns before a shock. Then do not touch. Leave it on during CPR unless it is in the way. Transport anyone who was shocked</td></tr></tbody></table></div>
      <p>VAD patients take blood thinners. Expect heavy nose or bowel bleeding, and infection where the line enters the skin.</p>` },

    { id: 'tubes', h: 'Lines, tubes and shunts', html: `
      <p>With a blocked shunt, pressure is rising in the skull.</p>
      <div class="tw"><table style="min-width:640px"><thead><tr><th>Device</th><th>Problem</th><th>Care</th></tr></thead><tbody>
      <tr><th>Central line</th><td>Broken, clotted, infected, bleeding</td><td>Direct pressure, transport</td></tr>
      <tr><th>Feeding tube</th><td>Out of place, aspiration. Low glucose if feeding stops in a diabetic</td><td>Out of place: stop the flow. Suction ready. Sitting, or on the <b>right side</b> with the head up 30 degrees</td></tr>
      <tr><th>Brain shunt</th><td><b>Blocked:</b> headache, vomiting, sleepy, seizure, slow pulse. Baby: bulging soft spot, high cry</td><td>Airway, ventilate, fast transport</td></tr>
      <tr><th>Colostomy, ileostomy</th><td>Dehydration, infected skin around it</td><td>Keep the bag on</td></tr>
      <tr><th>Vagus nerve stimulator</th><td>Used against seizures</td><td>Treat seizures as usual, follow protocol</td></tr></tbody></table></div>` },

    { id: 'home', h: 'Home care, hospice and homelessness', html: `
      <ul><li><b>Home care or nursing home:</b> talk to the person who gives daily care. What is new today? Bring papers and medicines. Clean hands and gloves: soap and water for <i>C. difficile</i>.</li>
      <li><b>Hospice:</b> care for comfort. Look at the DNR or treatment orders. They limit resuscitation, not kindness, oxygen or pain relief. Follow protocol after a death.</li>
      <li><b>Homelessness and poverty:</b> every emergency department must examine and stabilize, whether or not the patient can pay. Know the local shelters and services.</li></ul>
      <p>Abuse in children: <a href="#/notes/pediatrics/abuse">Pediatrics</a>. Abuse in older adults: <a href="#/notes/geriatrics/abuse">Geriatrics</a>.</p>` }
  ]
});
