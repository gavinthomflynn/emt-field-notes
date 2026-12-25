addNotes('abdominal', {
  sections: [
    { id: 'organs', h: 'Solid or hollow?', html: `
      <p>Lower ribs broken? Suspect the <b>liver, spleen or kidney</b>. After trauma, shock with no outside bleeding often means bleeding in the abdomen.</p>
      ${fig('anatomy/organs', 'Abdomen divided into four quadrants with its organs', 'Know what lies under the bruise.')}
      <div class="tw"><table><thead><tr><th></th><th>Solid</th><th>Hollow</th></tr></thead><tbody>
      <tr><th>Organs</th><td>Liver, spleen, pancreas, kidneys</td><td>Stomach, bowel, gallbladder, bladder</td></tr>
      <tr><th>When hurt</th><td><b>Bleed</b>, often heavily</td><td><b>Leak</b> acid, stool, bile or urine</td></tr>
      <tr><th>Danger</th><td>Shock, minutes to hours</td><td>Peritonitis and sepsis, hours to days</td></tr>
      <tr><th>Pain</th><td>May be mild at first</td><td>Severe, spreads, rigid belly</td></tr></tbody></table></div>
      <div class="tw"><table><thead><tr><th>Bruise or pain</th><th>Think of</th></tr></thead><tbody>
      <tr><td>Right upper abdomen, right shoulder</td><td>Liver</td></tr>
      <tr><td>Left upper abdomen, left shoulder</td><td>Spleen</td></tr>
      <tr><td>Flank, lower back</td><td>Kidney</td></tr>
      <tr><td>Around the navel</td><td>Severe internal bleeding</td></tr>
      <tr><td>Lower abdomen, pelvis</td><td>Bladder</td></tr></tbody></table></div>` },

    { id: 'mechanism', h: 'How it happens', html: `
      ${fig('abdominal/belts', 'Drawings of a lap belt worn too high and one worn correctly', 'Too high: the belt presses on organs. Correct: low, across the hip bones.')}
      <ul><li><b>Closed:</b> crash, fall, blow. The skin may show only a scrape.</li>
      <li><b>Open:</b> knife or gunshot. Look for an exit wound on the back and sides.</li>
      <li>A wound at or below the tip of the breastbone may have cut the <b>diaphragm</b>. Bowel can move into the chest, and breathing gets harder when the patient lies flat.</li>
      <li>Lift the airbag. A bent steering wheel means chest and abdominal injury.</li></ul>` },

    { id: 'assess', h: 'Assessment', html: `
      <p>Do not press on the abdomen if organs show or an object is stuck in it.</p>
      <ol><li>Life-threatening bleeding, airway, breathing.</li>
      <li>Skin, pulse, level of consciousness. <b>Low blood pressure is late.</b></li>
      <li>Look: bruises, wounds, swelling.</li>
      <li>Feel each quadrant, away from the pain first, light pressure only.</li>
      <li>Ask about vomiting, blood in urine or stool, pain elsewhere.</li>
      <li>Vital signs every 5 minutes.</li></ol>
      <div class="tw"><table><thead><tr><th>Word</th><th>Meaning</th></tr></thead><tbody>
      <tr><th>Guarding</th><td>Muscles tense to protect the belly</td></tr>
      <tr><th>Rebound tenderness</th><td>Hurts more when you let go. Do not test for it on purpose</td></tr>
      <tr><th>Referred pain</th><td>Felt away from the injured organ</td></tr>
      <tr><th>Peritonitis</th><td>Inflamed lining: severe pain, rigid belly</td></tr></tbody></table></div>
      <p>Another painful injury can hide abdominal pain, and so can alcohol. Judge by the mechanism.</p>` },

    { id: 'care', h: 'Care', html: `
      <h3>Closed injury</h3>
      <p>Oxygen, treat shock, keep warm, suction ready, nothing by mouth, fast transport. If the spine is fine, let the patient bend the knees.</p>
      <h3>Impaled object</h3>
      ${fig('abdominal/object', 'EMTs packing dressings around an object in the abdomen', 'Leave it in and pack around it.', 'narrow')}
      <h3>Evisceration</h3>
      ${steps([['abdominal/evis1', 'Moist dressing placed over the wound', 'Sterile dressing moistened with saline. Do not touch or push back.'],
        ['abdominal/evis2', 'Second cover placed over the dressing', 'Put an airtight cover over the moist dressing.'],
        ['abdominal/evis3', 'Cover taped in place', 'Tape it. Keep warm, face up, knees bent.']])}
      <div class="warn"><h3>Clothing stuck in the wound</h3><p>Cut around it. Never pull it out. Do not log roll this patient.</p></div>` },

    { id: 'gu', h: 'Kidneys, bladder and genitals', html: `
      ${fig('abdominal/bladder', 'Drawing of a broken pelvis with bone piercing the bladder', 'A broken pelvis can pierce the bladder.', 'narrow')}
      <div class="tw"><table style="min-width:640px"><thead><tr><th>Injury</th><th>Clues</th><th>Care</th></tr></thead><tbody>
      <tr><th>Kidney</th><td>Flank pain or bruise, lower rib fracture, blood in urine</td><td>Treat shock, transport</td></tr>
      <tr><th>Bladder</th><td>Broken pelvis, blood at the urethra. More likely when full</td><td>Treat shock, watch vital signs</td></tr>
      <tr><th>Outer genitals</th><td>Very painful, rarely life-threatening</td><td>Direct pressure, moist sterile dressing. Ice pack for a blow to the scrotum</td></tr>
      <tr><th>Amputated part</th><td></td><td>Stop bleeding with pressure. Sterile dressing (dry or moist, by protocol), bag, cool, not on ice</td></tr>
      <tr><th>Vaginal bleeding from trauma</th><td></td><td>Pad outside. <b>Never pack inside</b></td></tr></tbody></table></div>
      <p>Leave any object in place. In late pregnancy, tilt the patient to the left. See <a href="#/notes/obstetrics/trauma">Obstetrics</a>.</p>` },

    { id: 'assault', h: 'Sexual assault', html: `
      <ol><li>Is the scene safe? Is there a life threat?</li>
      <li>Privacy, calm voice, no judgment. Offer an EMT of the same sex.</li>
      <li>Ask only what you need for care. The police ask about the crime.</li>
      <li>Examine the genitals only if there is heavy bleeding.</li>
      <li>Ask the patient not to wash, change, use the toilet, eat or drink before the exam.</li>
      <li>Touch clothes as little as possible. Each item in its own <b>paper</b> bag, never plastic.</li>
      <li>Record facts and exact words. Follow reporting laws.</li></ol>` }
  ]
});
