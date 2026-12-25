addNotes('trauma', {
  sections: [
    { id: 'energy', h: 'Energy and mechanism', html: `
      <p>Speed matters more than weight. <b>Double the speed and the energy goes up four times.</b></p>
      <p><b>Mechanism of injury</b> is how energy reached the body. It tells you which injuries to look for before you can see them.</p>
      <div class="tw"><table><thead><tr><th>Idea</th><th>What it means on scene</th></tr></thead><tbody>
      <tr><td>Moving energy = ½ × mass × speed²</td><td>A small rise in speed is a big rise in harm</td></tr>
      <tr><td>Stopping distance</td><td>A sudden stop does more damage. Belts and airbags slow the stop</td></tr>
      <tr><td>Blunt injury</td><td>Skin may look normal over serious bleeding</td></tr>
      <tr><td>Penetrating injury</td><td>A small hole can hide deep damage</td></tr></tbody></table></div>
      <h3>The three collisions</h3>
      <ol><li>The <b>car</b> hits an object.</li><li>The <b>person</b> hits the inside of the car.</li><li>The <b>organs</b> hit the inside of the body.</li></ol>
      <div class="pair">${fig('trauma/car', 'Car with its front crushed against a pole', 'First collision: the damage shows the force')}${fig('trauma/coup', 'Drawing of a head hitting a windshield with bruising at the front and back of the brain', 'Third collision: the brain is hurt at the front and again at the back (coup-contrecoup)')}</div>` },

    { id: 'crashes', h: 'Crash types', html: `
      <div class="tw"><table style="min-width:640px"><thead><tr><th>Crash</th><th>Look for</th></tr></thead><tbody>
      <tr><th>Head-on</th><td>Knees on the dashboard: hip fracture or dislocation. Steering wheel: chest and abdomen. Windshield: head and neck</td></tr>
      <tr><th>Rear-end</th><td>Whiplash, worse without a headrest</td></tr>
      <tr><th>Side</th><td>Chest, abdomen and pelvis on the side that was hit, neck. A common cause of death</td></tr>
      <tr><th>Rollover</th><td>Many impacts. Ejection is the greatest danger</td></tr>
      <tr><th>Spin</th><td>Turning plus a side impact</td></tr>
      <tr><th>Motorcycle</th><td>Legs crushed, ejection, road rash. A helmet does not protect the neck</td></tr>
      <tr><th>Pedestrian</th><td>Speed, distance thrown, surface, run over or not. Expect several injuries</td></tr></tbody></table></div>
      <h3>Head-on: where the body hits</h3>
      <div class="trio tall">${fig('trauma/knees', 'Driver’s knee striking the dashboard with force passing to the hip', 'Knees to hip')}${fig('trauma/wheel', 'Driver’s chest striking the steering wheel', 'Chest and abdomen')}${fig('trauma/windshield', 'Driver’s head striking the windshield', 'Head and neck')}</div>
      <h3>Other crashes</h3>
      <div class="trio">${fig('trauma/rear', 'Car with its rear crushed', 'Rear-end')}${fig('trauma/side', 'Firefighters around a car hit from the side', 'Side')}${fig('trauma/rollover', 'Car on its roof', 'Rollover')}</div>` },

    { id: 'restraints', h: 'Belts and airbags', html: `
      ${fig('trauma/belt', 'Chest and abdomen with red marks in the shape of a seat belt', 'A mark in the shape of the belt means internal injury until proven otherwise.')}
      <ul><li>Belt too <b>high</b>: abdominal organs. Too <b>low</b>: hip dislocation.</li>
      <li>Lap belts can break the lower spine, mostly in children and older adults.</li>
      <li>Airbags can scrape or bruise the face, neck, chest and arms. Lift the bag and look at the steering wheel.</li>
      <li>Children under 4 feet 9 inches ride in the back. Never put a rear-facing seat in front of an airbag.</li>
      <li>An airbag that did not open can still go off while you work.</li></ul>` },

    { id: 'falls', h: 'Falls', html: `
      ${fig('trauma/fall', 'Drawing of a girl landing on her feet with force passing up the leg to the spine', 'A landing on the feet sends force from the heel up to the spine.', 'narrow')}
      <p>Ask three things: <b>how high, onto what, and what landed first?</b></p>
      <ul><li>Over 10 feet is significant at any age. In a child, so is 2 to 3 times the child’s height. Look closely after any fall from the child’s own height or higher.</li>
      <li>Young children are top-heavy and land on their heads.</li>
      <li>An older adult can be seriously hurt by a fall from standing. Ask what caused the fall, and about blood thinners.</li></ul>` },

    { id: 'penetrating', h: 'Stab and gunshot wounds', html: `
      ${fig('trauma/cavity', 'Drawing of a bullet path with a wide temporary cavity and a narrow permanent cavity', 'A bullet stretches tissue well beyond its own path (cavitation).')}
      <div class="tw"><table><thead><tr><th>Low energy</th><th>Medium and high energy</th></tr></thead><tbody>
      <tr><td>Knife, ice pick, impaled object</td><td>Handgun, rifle</td></tr>
      <tr><td>Damage stays near the path</td><td>Damage can be far from the path</td></tr>
      <tr><td>The blade may have been moved around inside</td><td>The bullet may tumble, break up or change direction</td></tr></tbody></table></div>
      <ul><li>Look everywhere: back, armpits, groin, skin folds.</li>
      <li>Record how many wounds and where. Leave “entrance” and “exit” to the hospital.</li>
      <li>Solid organs such as the liver tolerate stretching badly.</li></ul>` },

    { id: 'blast', h: 'Blast injuries', html: `
      <p>Ruptured eardrum after a blast? Suspect lung injury.</p>
      ${fig('trauma/blast', 'Rings around an explosion showing primary, secondary, tertiary and quaternary injuries', 'Four ways that an explosion injures')}
      <div class="tw"><table><thead><tr><th>Type</th><th>Cause</th><th>Example</th></tr></thead><tbody>
      <tr><th>Primary</th><td>Pressure wave</td><td>Eardrum, lung, bowel</td></tr>
      <tr><th>Secondary</th><td>Flying debris</td><td>Penetrating wounds</td></tr>
      <tr><th>Tertiary</th><td>Body thrown</td><td>Fractures, head injury</td></tr>
      <tr><th>Quaternary</th><td>Everything else</td><td>Burns, crush, toxic smoke</td></tr>
      <tr><th>Quinary</th><td>Contaminants released</td><td>Radiation, chemicals</td></tr></tbody></table></div>
      <ul><li>Primary injuries often leave <b>no mark</b>. The <b>ear</b> is the most sensitive organ.</li>
      <li>Chest pain, coughing blood or crackling under the skin: lung injury. Give oxygen. Avoid positive pressure unless breathing is inadequate, because it can make the lung injury worse.</li>
      <li><b>Lung injury</b> is the most common cause of death. Head injury is another common one.</li></ul>
      <p>Look out for a second device meant for rescuers. See <a href="#/notes/terrorism/attack">Terrorism</a>.</p>` },

    { id: 'care', h: 'Care of the patient with many injuries', html: `
      <ol><li>Scene safety, number of patients, more help.</li>
      <li><b>Severe bleeding</b>: pressure, packing, tourniquet.</li>
      <li>Airway with spinal precautions, oxygen, ventilation.</li>
      <li>Seal open chest wounds.</li>
      <li>Keep warm, treat for shock.</li>
      <li>Load and go. Scene time 10 minutes or less.</li>
      <li>On the way: SAMPLE, secondary assessment, vital signs every 5 minutes, call the trauma center.</li></ol>
      <div class="critical"><h3>Do not splint one leg while the patient bleeds inside</h3><p>For an unstable patient, small injuries are treated during transport or not at all. The <b>golden hour</b> is the first 60 minutes after the injury.</p></div>` },

    { id: 'destination', h: 'Where to go', html: `
      <div class="tw"><table><thead><tr><th>Trauma center</th><th>What it offers</th></tr></thead><tbody>
      <tr><th>Level I</th><td>Every kind of trauma care, day and night, plus research and prevention</td></tr>
      <tr><th>Level II</th><td>Can begin definitive care for all patients</td></tr>
      <tr><th>Level III</th><td>Assess, resuscitate, stabilize, then transfer</td></tr>
      <tr><th>Level IV</th><td>Advanced trauma life support before transfer</td></tr></tbody></table></div>
      <h3>Reasons for a trauma center</h3>
      <div class="tw"><table><thead><tr><th>Vital signs</th><th>Injuries</th><th>Mechanism</th></tr></thead><tbody>
      <tr><td>Glasgow score 13 or less</td><td>Penetrating wound of the head, neck, torso or upper limbs</td><td>Ejected from the vehicle</td></tr>
      <tr><td>Systolic under 90, or under 110 at 65 and older</td><td>Flail chest, unstable pelvis</td><td>Death in the same vehicle</td></tr>
      <tr><td>Breathing under 10 or over 29</td><td>Two or more thigh or upper arm fractures</td><td>Fall over 10 feet</td></tr>
      <tr><td></td><td>Crushed or pulseless limb, amputation above the wrist or ankle</td><td>Pedestrian or cyclist thrown or run over</td></tr>
      <tr><td></td><td>Open or depressed skull fracture, paralysis</td><td></td></tr></tbody></table></div>
      <div class="conflict"><h3>Serious fall for an adult</h3>
      <p><b>On the exam:</b> over 10 feet.</p>
      <p class="other">You may also see over 20 feet, on older charts.</p></div>
      <p>Go to a pediatric trauma center for a child if there is one. Think about a helicopter when road transport is too long or the patient is trapped.</p>` }
  ]
});
