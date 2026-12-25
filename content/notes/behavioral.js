addNotes('behavioral', {
  sections: [
    { id: 'medical', h: 'Rule out a medical cause', html: `
      <p>Strange behavior is <b>medical until proven otherwise</b>.</p>
      <p>A <b>behavioral emergency</b> is any situation where behavior puts someone in danger or stops a person from caring for themselves. Many of these patients have no mental illness.</p>
      <div class="tw"><table><thead><tr><th>Check</th><th>Because it could be</th></tr></thead><tbody>
      <tr><td>Blood glucose</td><td>Low or high sugar</td></tr>
      <tr><td>SpO₂ and breathing</td><td>Low oxygen</td></tr>
      <tr><td>Head, pupils</td><td>Head injury, stroke, drugs</td></tr>
      <tr><td>Temperature</td><td>Infection, heatstroke, hypothermia</td></tr>
      <tr><td>Pill bottles, needles, alcohol</td><td>Overdose or withdrawal</td></tr>
      <tr><td>Recent seizure</td><td>Postictal state</td></tr></tbody></table></div>
      <p>In older adults a simple urinary infection can cause sudden confusion.</p>
      <div class="tw"><table><thead><tr><th></th><th>Delirium</th><th>Dementia</th></tr></thead><tbody>
      <tr><th>Start</th><td><b>Sudden</b></td><td>Slow, over months to years</td></tr>
      <tr><th>Course</th><td>Comes and goes</td><td>Steady decline</td></tr>
      <tr><th>Meaning</th><td>An emergency. Find the cause</td><td>Ask what is normal for them</td></tr></tbody></table></div>` },

    { id: 'safety', h: 'Stay safe and calm things down', html: `
      <p><b>Weapons or violence:</b> stay out and call police. Leaving an unsafe scene is not abandonment.</p><p>Keep the exit behind you, and never let the patient get between you and the door. Stand at a <b>45-degree angle</b>. One person does the talking.</p>
      ${fig('behavioral/angle', 'Responder crouched at an angle to a seated patient, talking', 'Sit or stand at an angle, at a distance, with a clear way out.')}
      <div class="tw"><table><thead><tr><th>Do</th><th>Do not</th></tr></thead><tbody>
      <tr><td>Say who you are and what you will do</td><td>Threaten, argue or shout</td></tr>
      <tr><td>Listen. Repeat back what you hear</td><td>Say “I know how you feel”</td></tr>
      <tr><td>Give space. Ask before touching</td><td>Crowd, or make quick moves</td></tr>
      <tr><td>Be honest</td><td>Lie, or go along with a delusion</td></tr>
      <tr><td>Remove people who upset the patient</td><td>Leave the patient alone</td></tr></tbody></table></div>
      <p>If a patient hears voices, you might say: “I don’t hear them, but I can see that this is frightening.”</p>
      <p>Eye contact helps most people. For a person with autism it can be stressful, so do not force it.</p>` },

    { id: 'violence', h: 'Signs of coming violence', html: `
      ${fig('behavioral/posture', 'Angry man pointing at an EMT in a kitchen while another person crouches behind him', 'Watch the posture, the hands and what is within reach.')}
      <ul><li><b>History:</b> violent before, drug or alcohol use</li>
      <li><b>Posture:</b> tense, on the edge of the seat</li>
      <li><b>Scene:</b> knives, glass or anything that could be a weapon</li>
      <li><b>Voice:</b> loud, obscene, bizarre</li>
      <li><b>Activity:</b> pacing, clenched fists, glaring. Often the best clue</li></ul>
      <p>A patient who says that voices are telling them to kill someone should be believed.</p>` },

    { id: 'suicide', h: 'Suicide', html: `
      <p>Ask directly: “Are you thinking of killing yourself?” Never leave the patient alone. Suicide and crisis lifeline: <b>988</b>.</p>
      <p><b>Depression</b> is the biggest risk factor. People who talk about suicide do act on it. Take every statement seriously.</p>
      <div class="tw"><table><thead><tr><th>Higher risk</th><th>Warning signs</th></tr></thead><tbody>
      <tr><td><b>A past attempt</b></td><td>Hopeless, tearful, flat</td></tr>
      <tr><td>A specific plan, or collecting pills or a gun</td><td>Cannot talk about the future</td></tr>
      <tr><td>Recent loss, serious illness</td><td>Made a will</td></tr>
      <tr><td>Alcohol or drug use</td><td>Pulls away from family and friends</td></tr>
      <tr><td>Older men, living alone</td><td>Sudden change from depressed to agitated</td></tr></tbody></table></div>
      <h3>What you do</h3>
      <ol><li>Is the scene safe? A suicidal person may also harm you.</li>
      <li>Treat injuries and overdose first.</li>
      <li>Ask directly about thoughts, plan and means.</li>
      <li>Stay with the patient. Have police secure weapons.</li>
      <li>Transport with kindness, and write down exact words.</li></ol>
      <p>Suicide is the second leading cause of death from age 10 to 24. The rate is highest in people 75 and older.</p>` },

    { id: 'conditions', h: 'Conditions to recognize', html: `
      <div class="tw"><table style="min-width:640px"><thead><tr><th>Condition</th><th>Looks like</th><th>Approach</th></tr></thead><tbody>
      <tr><th>Psychosis</th><td>Out of touch with reality</td><td>Calm, short sentences. Talk about real things. Do not touch</td></tr>
      <tr><th>Schizophrenia</th><td>Starts from about 16 to 30. Hallucinations, delusions, paranoia, flat face</td><td>As for psychosis</td></tr>
      <tr><th>Bipolar disorder</th><td>Swings between depression and mania: little sleep, fast speech, risky acts</td><td>Quiet setting, safety. Higher suicide risk</td></tr>
      <tr><th>Depression</th><td>Sad or empty for 2 weeks or more, sleep and weight change</td><td>Ask about suicide</td></tr>
      <tr><th>PTSD (posttraumatic stress disorder)</th><td>Flashbacks, startles easily, avoids reminders</td><td>Reduce noise, explain before you touch, ask how to help</td></tr></tbody></table></div>
      <p><b>Hallucination:</b> seeing or hearing something that is not there. <b>Delusion:</b> a false belief that facts do not change.</p>
      <div class="conflict"><h3>Severe agitation</h3>
      <p><b>On the exam:</b> extreme agitation with fever and a fast pulse is an emergency. Look for the cause, such as stimulants or infection, call ALS early and watch closely. These patients can go into cardiac arrest.</p>
      <p class="other">You may also see the old term “excited delirium”. It is no longer used.</p></div>` },

    { id: 'restraint', h: 'Restraint', html: `
      <p>A restrained patient who suddenly goes quiet <b>may have stopped breathing</b>.</p>
      <p>Try talking first. Use restraint only to protect the patient or others, with the least force that works. Involve police and medical control. Without a legal reason it can be assault, battery or false imprisonment.</p>
      ${steps([['behavioral/restrain1', 'Team holding a patient’s arms and legs while securing the ankles', 'Five people: one per limb and one at the head. Lay the patient face up, then secure wrists and ankles.'],
        ['behavioral/restrain2', 'Team fastening a strap across the thighs', 'Strap the legs above the knees.'],
        ['behavioral/restrain3', 'Team fastening chest straps on the stretcher', 'Fasten the other straps. The chest must be able to rise.'],
        ['behavioral/restrain4', 'Restrained patient lying face up while EMTs check the arms', 'Keep talking calmly. Check breathing and circulation again and again.']])}
      <div class="critical"><h3>Positional asphyxia</h3><p>A patient held face down, or with weight on the chest or back, can stop breathing and die. Never restrain face down, and never sandwich a patient between boards.</p></div>
      <div class="pair">${fig('behavioral/arms', 'Restrained patient with one arm up and one arm down', 'One arm up, one arm down')}${fig('behavioral/circulation', 'EMT checking the pulse at a restrained wrist', 'Check pulse, movement and feeling past each restraint')}</div>
      <ul><li>Raise the head of the stretcher at least 30 degrees.</li>
      <li>Soft restraints are safer than hard ones.</li>
      <li>If police use handcuffs, an officer with the key rides along.</li>
      <li>Do not remove restraints before the hospital unless care requires it.</li>
      <li>Document why, how, the type used and every check.</li></ul>
      <div class="conflict"><h3>Rechecking a restrained patient</h3>
      <p><b>On the exam:</b> every 5 minutes, and watch breathing without a break.</p>
      <p class="other">You may also see every 15 minutes.</p></div>` },

    { id: 'legal', h: 'Refusal and consent', html: `
      <ul><li>An adult who understands the situation and the risks can refuse care.</li>
      <li>A patient who cannot make a sound decision, or is a danger to self or others, can be taken without consent under the law. Call police and medical control.</li>
      <li>In doubt? Treating and transporting is usually safer than leaving.</li>
      <li>Record what you saw and quote the patient. Do not write opinions such as “crazy” or “drunk”.</li></ul>
      <p>More in <a href="#/notes/legal/refusal">Medical, legal and ethical</a>.</p>` }
  ]
});
