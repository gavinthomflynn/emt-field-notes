addNotes('head-spine', {
  sections: [
    { id: 'skull', h: 'Scalp and skull', html: `
      <p>A <b>closed</b> head injury has no opening to the brain. An <b>open</b> one does. The scalp bleeds heavily, and in a baby this alone can cause shock.</p>
      <div class="pair">${fig('head-spine/raccoon', 'Bruising around both eyes', 'Raccoon eyes')}${fig('head-spine/battle', 'Bruising behind an ear', 'Battle sign, behind the ear')}</div>
      <p>These bruises can take up to 24 hours to appear. If you do not see them, a fracture is still possible.</p>
      <div class="pair">${fig('head-spine/linear', 'Skull with a thin crack', '<b>Linear.</b> About 80%. No deformity')}${fig('head-spine/depressed', 'Skull with a dented area', '<b>Depressed.</b> Bone pushed toward the brain')}</div>
      <div class="pair">${fig('head-spine/basilar', 'Skull with a crack at the base and fluid from the ear', '<b>Basilar.</b> Clear fluid from ear or nose')}${fig('head-spine/open', 'Skull with an open wound', '<b>Open.</b> Brain exposed. High risk of infection')}</div>
      <ul><li>Bleeding scalp: direct pressure. If the skull may be broken, press gently around the area.</li>
      <li>Never probe the wound, remove an impaled object or pack the ear or nose.</li></ul>` },

    { id: 'brain', h: 'Brain injuries', html: `
      <p>A <b>changing level of consciousness</b> is the most important sign of brain injury. Low oxygen and low blood pressure double the harm, so prevent both, even once.</p>
      <p><b>Primary injury</b> happens at impact. <b>Secondary injury</b> comes later from swelling, bleeding, low oxygen and low blood pressure. That is the part you can prevent.</p>
      ${fig('neurologic/bleeds', 'Drawing of an epidural and a subdural hematoma', 'Where the blood collects')}
      <div class="tw"><table style="min-width:640px"><thead><tr><th>Injury</th><th>What happens</th><th>Typical story</th></tr></thead><tbody>
      <tr><th>Concussion</th><td>Brain works badly for a while. No visible damage</td><td>Confused, asks the same question, forgets. About 90% never pass out</td></tr>
      <tr><th>Contusion</th><td>Bruised brain</td><td>Longer or worse symptoms</td></tr>
      <tr><th>Epidural hematoma</th><td><b>Artery</b> bleeds outside the dura</td><td>Blow to the temple, passes out, wakes up, then declines <b>fast</b>. One pupil large</td></tr>
      <tr><th>Subdural hematoma</th><td><b>Vein</b> bleeds under the dura</td><td>Older adult, alcohol or blood thinner. Declines <b>slowly</b></td></tr>
      <tr><th>Subarachnoid</th><td>Bleeding into spinal fluid</td><td>Sudden terrible headache, stiff neck</td></tr>
      <tr><th>Intracerebral</th><td>Bleeding inside the brain</td><td>Quick decline once symptoms begin</td></tr></tbody></table></div>
      <p><b>Retrograde amnesia:</b> forgets what came before. <b>Anterograde amnesia:</b> cannot remember what came after.</p>` },

    { id: 'pressure', h: 'Rising pressure in the skull', html: `
      <div class="tw"><table><thead><tr><th></th><th>Cushing triad (brain)</th><th>Shock (blood loss)</th></tr></thead><tbody>
      <tr><th>Blood pressure</th><td><b>Up</b>, wide pulse pressure</td><td><b>Down</b></td></tr>
      <tr><th>Pulse</th><td><b>Slow</b></td><td><b>Fast</b></td></tr>
      <tr><th>Breathing</th><td><b>Irregular</b></td><td>Fast, shallow</td></tr></tbody></table></div>
      <p>Other signs: headache, vomiting, one large or slow pupil, seizure, abnormal posture. Arms bent inward is <b>decorticate</b>. Arms straight out and turned in is <b>decerebrate</b>, which is worse.</p>
      <div class="critical"><h3>Do not hyperventilate by habit</h3><p>Fast breaths narrow the brain’s vessels and cut its blood flow. Aim for an end-tidal CO₂ of 35 to 45. Only when the brain is herniating, and your protocol allows it: about 20 breaths a minute in adults, 25 in children, 30 in infants, for an end-tidal CO₂ of 30 to 35.</p></div>` },

    { id: 'head-care', h: 'Care for a head injury', html: `
      <p>Head injury with low blood pressure: look for <b>bleeding somewhere else</b>.</p>
      <ol><li>Hold the head still. Open the airway with a <b>jaw thrust</b>. If that fails, use the head tilt, because an open airway comes first.</li>
      <li>Oxygen early. Keep SpO₂ at 94% or higher. Assist slow or shallow breathing.</li>
      <li>Control bleeding, treat shock, keep warm.</li>
      <li>Glasgow score and pupils now, and again every 5 minutes. Write down the times.</li>
      <li>Raise the head 30 degrees, or the head end of the board.</li>
      <li>Expect vomiting and seizures. Suction ready. Tilt the board as one unit if the patient vomits.</li>
      <li>Transport to a trauma center.</li></ol>
      <div class="tw"><table><thead><tr><th>Score</th><th>Eyes</th><th>Speech</th><th>Movement</th></tr></thead><tbody>
      <tr><th>6</th><td></td><td></td><td>Obeys</td></tr>
      <tr><th>5</th><td></td><td>Oriented</td><td>Localizes pressure</td></tr>
      <tr><th>4</th><td>Open on their own</td><td>Confused</td><td>Withdraws</td></tr>
      <tr><th>3</th><td>To sound</td><td>Wrong words</td><td>Bends abnormally</td></tr>
      <tr><th>2</th><td>To pressure</td><td>Sounds only</td><td>Straightens abnormally</td></tr>
      <tr><th>1</th><td>None</td><td>None</td><td>None</td></tr></tbody></table></div>
      <p>Glasgow Coma Scale: 13 to 15 mild, 9 to 12 moderate, <b>8 or less severe</b>.</p>` },

    { id: 'spine', h: 'Spine injuries', html: `
      <div class="tw"><table><thead><tr><th>Force</th><th>Example</th></tr></thead><tbody>
      <tr><td>Compression (axial loading)</td><td>Dive into shallow water, fall onto the feet</td></tr>
      <tr><td>Bent forward or back</td><td>Head-on or rear-end crash</td></tr>
      <tr><td>Twist or side bend</td><td>Side impact</td></tr>
      <tr><td>Pulled apart</td><td>Hanging</td></tr></tbody></table></div>
      <p><b>Signs:</b> pain or tenderness along the spine, a step in the bones, numbness, weakness, lost bladder or bowel control, lasting erection. <b>Neck cord injury:</b> all limbs, and breathing with the belly only. <b>Lower back:</b> legs only.</p>
      <div class="pair">${fig('head-spine/hands', 'Patient squeezing both of an EMT’s hands', 'Squeeze both hands. Equal?')}${fig('head-spine/feet', 'EMT checking foot strength', 'Push and pull with the feet. Equal?')}</div>
      <p><b>Neurogenic shock:</b> low blood pressure, pulse normal or slow, warm dry skin below the injury. See <a href="#/notes/shock/types">Shock</a>.</p>
      <p>A patient who can walk may still have a spine injury. Never ask them to move the neck as a test.</p>` },

    { id: 'who', h: 'Who needs spinal motion restriction?', html: `
      <p>A penetrating wound alone: <b>no spinal board or collar</b>. Do not delay.</p>
      <p>After <b>blunt</b> trauma, any one of these:</p>
      <ul><li>Not fully alert, or intoxicated</li><li>Pain or tenderness in the middle of the neck or back</li><li>Weakness or numbness</li><li>Deformed spine</li><li>A painful injury that takes attention away, such as a broken thigh</li><li>You cannot communicate well</li></ul>
      <p>The mechanism alone is not enough. Follow local protocol.</p>
      <div class="critical"><h3>Do not force the head straight</h3><p>Stop and secure it as found if moving causes more pain, muscle spasm, numbness, weakness or trouble breathing.</p></div>
      <p>Long boards are for moving the patient. They hurt, cause pressure sores and make breathing harder, so many systems use the stretcher itself for transport.</p>` },

    { id: 'packaging', h: 'Collar, board and vest', html: `
      <h3>Cervical collar</h3>
      ${steps([['head-spine/collar1', 'EMT holding a patient’s head from behind', 'One person holds the head in line.'],
        ['head-spine/collar2', 'EMT measuring a collar', 'Measure. The size must be right.'],
        ['head-spine/collar3', 'Chin part of the collar being placed', 'Place the chin support first.'],
        ['head-spine/collar4', 'Collar being fastened', 'Wrap and fasten. <b>Keep holding the head.</b>']])}
      <h3>Long board</h3>
      ${steps([['head-spine/board1', 'EMT holding the head of a patient on the ground', 'Hold the head. Check pulse, movement and feeling. Collar on.'],
        ['head-spine/board2', 'EMTs kneeling beside the patient with their hands on the far side', 'Kneel on one side. Hands on the far side.'],
        ['head-spine/board3', 'Patient rolled as one unit toward the EMTs', 'The person at the <b>head gives the count</b>. Roll as one, check the back, slide the board in.'],
        ['head-spine/board4', 'Straps over the chest', 'Strap the <b>upper torso first</b>.'],
        ['head-spine/board5', 'Straps over pelvis and legs', 'Then pelvis and legs. Pad the gaps.'],
        ['head-spine/board6', 'Head blocks and tape on the board', '<b>Head last.</b> No tape over chin or throat. Recheck pulse, movement and feeling.']])}
      <h3>Seated, stable patient: vest device</h3>
      ${steps([['head-spine/vest1', 'EMTs holding the head and placing a collar in a car', 'Hold the head, check limbs, apply the collar.'],
        ['head-spine/vest2', 'Vest being slid behind the patient', 'Slide the vest behind the back.'],
        ['head-spine/vest3', 'Torso straps being fastened', 'Fasten torso straps, then groin straps.'],
        ['head-spine/vest4', 'Head being secured to the vest', 'Pad, then secure the head last. Turn onto a long board.']])}
      <p>Unstable, or the scene is dangerous? Skip the vest and use rapid extrication. See <a href="#/notes/lifting/rapid">Lifting and moving</a>.</p>` },

    { id: 'helmet', h: 'Helmets and children', html: `
      <div class="tw"><table><thead><tr><th>Leave it on</th><th>Take it off</th></tr></thead><tbody>
      <tr><td>Fits well, head does not move inside</td><td>Loose, head moves</td></tr>
      <tr><td>Airway and breathing are fine</td><td>You cannot reach the airway</td></tr>
      <tr><td>Spine can be kept in line</td><td>Full-face helmet</td></tr>
      <tr><td></td><td><b>Cardiac arrest</b></td></tr></tbody></table></div>
      <p>Sports helmet: take off the face mask and leave the helmet. If you remove the helmet, also remove or pad for the shoulder pads.</p>
      ${steps([['head-spine/helmet1', 'EMT opening the face shield', 'Open the shield. Check the airway. Remove glasses.'],
        ['head-spine/helmet2', 'EMT holding helmet and jaw while the strap is loosened', 'Hold helmet and jaw. Partner loosens the strap.'],
        ['head-spine/helmet3', 'Partner supporting the jaw and the back of the head', 'Partner takes over: one hand on the jaw, one behind the head.'],
        ['head-spine/helmet4', 'Helmet pulled halfway off', 'Slide it halfway off, then stop.'],
        ['head-spine/helmet5', 'Partner sliding a hand up behind the head', 'Partner slides the hand up behind the head.'],
        ['head-spine/helmet6', 'Helmet off, head held in line', 'Remove it, hold the head in line, apply a collar.']])}
      ${fig('head-spine/child', 'Child on a board with padding under the shoulders', 'A child’s big head bends the neck forward. Pad under the shoulders.', 'narrow')}` }
  ]
});
