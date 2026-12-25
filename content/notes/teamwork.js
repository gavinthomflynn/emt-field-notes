addNotes('teamwork', {
  sections: [
    { id: 'talk', h: 'Talking with patients', html: `
      <p>Ask an open question first. Save yes-or-no questions for someone short of breath. Never say “Everything will be fine.” Do not use medical jargon.</p>
      <ul><li>Say your name and use theirs. Eye level, calm voice, simple words.</li>
      <li><b>One EMT asks.</b> Let the patient answer, and wait.</li>
      <li>Be honest. If it will hurt, say so just before.</li>
      <li>Touch only the shoulder, arm or hand to comfort.</li></ul>
      <div class="tw"><table style="min-width:640px"><thead><tr><th>Technique</th><th>Example</th></tr></thead><tbody>
      <tr><th>Open question</th><td>“Tell me what happened.”</td></tr>
      <tr><th>Closed question</th><td>“Does your chest hurt?”</td></tr>
      <tr><th>Facilitation</th><td>“Go on.”</td></tr>
      <tr><th>Reflection</th><td>“You say it began at breakfast?”</td></tr>
      <tr><th>Clarification</th><td>“What do you mean by dizzy?”</td></tr>
      <tr><th>Empathy</th><td>“That must be frightening.”</td></tr></tbody></table></div>
      <div class="warn"><h3>Avoid</h3><p>False promises, advice nobody asked for, leading questions (“It is sharp, right?”), interrupting, “why” questions that sound like blame.</p></div>
      <p><b>Another language:</b> professional interpreter if possible, short questions, point. Ask the hospital for one early. Children should not interpret unless there is no other way.</p>
      <p><b>Getting angry (STAMP):</b> staring, tone of voice, anxiety, mumbling, pacing. Keep your distance and a way out, speak softly, listen, set limits, never threaten.</p>
      <p><a href="#/notes/special/senses">Hearing and sight</a>, <a href="#/notes/pediatrics/ages">children</a>, <a href="#/notes/geriatrics/talking">older adults</a>, <a href="#/notes/ems-safety/stress">grief</a>.</p>` },

    { id: 'radio', h: 'Radio and medical control', html: `
      <p>Order not clear? <b>Ask.</b></p>
      <div class="pair">${fig('teamwork/portable', 'Two EMTs using portable radios beside an ambulance', 'Portable radio: away from the ambulance')}${fig('teamwork/medcontrol', 'Physician on the telephone', 'Online medical control: live')}</div>
      <ol><li>Check that the channel is free.</li><li>Press the button, <b>wait 1 second</b>, microphone 2 to 3 inches from your mouth.</li><li>Say who you are calling, then who you are.</li><li>Short and clear. No codes, slang or names. Numbers: “1381, one-three-eight-one.”</li><li>Repeat every order back.</li></ol>
      <h3>Patient report by radio</h3>
      <ol><li>Unit and level (BLS or ALS)</li><li>Special alert (stroke, trauma)</li><li>Hospital and arrival time</li><li>Age and sex</li><li>Chief complaint</li><li>Short history</li><li>Findings: mental status, vital signs</li><li>Care given</li><li>Response to care</li><li>“Any questions or orders?”</li></ol>
      <div class="tw"><table><thead><tr><th>Equipment</th><th>Meaning</th></tr></thead><tbody>
      <tr><th>Base station</th><td>Fixed place, strong</td></tr><tr><th>Mobile radio</th><td>Built into the vehicle</td></tr>
      <tr><th>Repeater</th><td>Receives a weak signal and sends it out stronger</td></tr>
      <tr><th>Simplex</th><td>One person talks at a time</td></tr><tr><th>Duplex</th><td>Both can talk at once</td></tr>
      <tr><th>FCC</th><td>Agency that controls radio use in the United States</td></tr></tbody></table></div>
      <p>Radio dead? Use the phone, or follow your standing orders.</p>` },

    { id: 'handoff', h: 'Handing over the patient', html: `
      <p>Handoff is where mistakes happen. Face to face, in a quiet place.</p>
      ${fig('teamwork/handoff', 'EMT and nurse talking beside a seated patient', 'Look at each other. One person speaks. Lifesaving care does not stop.', 'narrow')}
      <div class="tw"><table><thead><tr><th>SBAT</th><th>Example</th></tr></thead><tbody>
      <tr><th>Situation</th><td>“Stroke alert. 71-year-old woman, weak right arm.”</td></tr>
      <tr><th>Background</th><td>“Last known well at 9:10. High blood pressure. Takes a blood thinner.”</td></tr>
      <tr><th>Assessment</th><td>“Awake, slurred speech, BP 188/96, pulse 88, glucose 110.”</td></tr>
      <tr><th>Treatment</th><td>“Head raised, nothing by mouth. No change on the way.”</td></tr></tbody></table></div>
      <p>End with: “Do you have any questions?” Then a signature for the transfer.</p>` },

    { id: 'report', h: 'Patient care report', html: `
      <p>Report facts: “smells of alcohol,” not “drunk.” Never write down something you did not do or measure.</p>
      <p>Used for further care, legal proof, billing, teaching, quality and research. Write it soon and complete. <b>Not written means not done.</b></p>
      <div class="tw"><table><thead><tr><th>SOAP</th><th>What goes there</th></tr></thead><tbody>
      <tr><th>Subjective</th><td>What people <b>tell</b> you: “My chest hurts”</td></tr>
      <tr><th>Objective</th><td>What you <b>find</b>: BP 150/90, pale skin</td></tr>
      <tr><th>Assessment</th><td>Your impression</td></tr><tr><th>Plan</th><td>Care and transport</td></tr></tbody></table></div>
      <p><b>CHART</b> = chief complaint, history, assessment, treatment (Rx), transport.</p>
      <ul><li><b>Pertinent negative:</b> an important “no,” such as “denies shortness of breath.”</li>
      <li>Patient’s own words in quotation marks.</li>
      <li>24-hour time: 2:30 PM is 1430. Midnight is 0000.</li></ul>
      <h3>Mistakes</h3>
      ${fig('teamwork/correct', 'Hand correcting a paper report', 'Paper: single line, initials, correct text. Never erase or cover it.', 'narrow')}
      <ul><li>Found later: add a dated, initialed addendum. Electronic: use its amendment function.</li>
      <li>Wrong dose or dropped patient: care for the patient, tell the hospital and your supervisor, write exactly what happened.</li>
      <li>False reports can cost you your certification.</li></ul>
      <p><b>Refusal:</b> write a full report too. <a href="#/notes/legal/refusal">Steps for a refusal</a>.</p>` },

    { id: 'team', h: 'Working as a team', html: `
      <p>See a mistake about to happen? <b>Speak up, whatever your rank.</b></p>
      <p>Good teams have a common goal, clear roles, practice, one leader and good communication.</p>
      <div class="tw"><table><thead><tr><th>Closed loop</th><th>Example</th></tr></thead><tbody>
      <tr><th>Leader</th><td>“Sam, give oxygen at 2 liters by cannula.”</td></tr>
      <tr><th>Sam</th><td>“Oxygen, 2 liters by cannula.”</td></tr>
      <tr><th>Sam, later</th><td>“Oxygen is on, 2 liters.”</td></tr></tbody></table></div>
      <h3>PACE: something is wrong</h3>
      <div class="tw"><table><thead><tr><th>Step</th><th>Say</th></tr></thead><tbody>
      <tr><th>Probe</th><td>“What was his blood pressure?”</td></tr>
      <tr><th>Alert</th><td>“It is 84. That is too low for nitroglycerin.”</td></tr>
      <tr><th>Challenge</th><td>“We should not give it. Let us call medical control.”</td></tr>
      <tr><th>Emergency</th><td>“Stop! Do not give it!”</td></tr></tbody></table></div>
      ${fig('teamwork/assist', 'Two EMTs beside an ambulance, one signaling', 'Everyone watches the whole scene, not only their own task.', 'narrow')}
      <p><b>Helping ALS:</b> prepare the patient, set up equipment, assist, continue care. Never go past your scope. Good CPR and ventilation stay the base of all care.</p>` },

    { id: 'thinking', h: 'Clear thinking', html: `
      <p>Collect data, interpret, choose the likely problem, plan, act, <b>check whether it worked</b>.</p>
      <div class="tw"><table><thead><tr><th>Trap</th><th>Example</th></tr></thead><tbody>
      <tr><th>Bias</th><td>“He is homeless, so he must be drunk.”</td></tr>
      <tr><th>Anchoring</th><td>You stay with your first idea, although the findings do not fit</td></tr>
      <tr><th>Overconfidence</th><td>“I do not need to check the glucose.”</td></tr></tbody></table></div>
      <p><b>Conflict:</b> the patient first, stay calm, talk about the problem and not the person, discuss the rest after the call.</p>` }
  ]
});
