addNotes('face-neck', {
  sections: [
    { id: 'airway', h: 'Airway first', html: `
      <p>A blow hard enough to break the face can also injure the <b>neck and brain</b>.</p>
      <p>The face and neck bleed and swell a lot. Suction early, and expect vomiting from swallowed blood.</p>
      <div class="tw"><table><thead><tr><th>What blocks the airway</th><th>What you do</th></tr></thead><tbody>
      <tr><td>Blood, clots, vomit</td><td>Suction. Let an alert patient sit and lean forward if the spine is not injured</td></tr>
      <tr><td>Teeth, broken dentures</td><td>Remove loose pieces and take them along</td></tr>
      <tr><td>Tongue, with a broken lower jaw</td><td>Jaw thrust. Lying flat makes this worse</td></tr>
      <tr><td>Swelling</td><td>Oxygen, ALS, early transport</td></tr></tbody></table></div>
      <div class="warn"><h3>No nasal airway</h3><p>Do not use a nasal airway when you suspect a broken nose, severe facial injury or skull base fracture.</p></div>
      <h3>Soft tissue of the face</h3>
      <ul><li>Direct pressure with a sterile dressing. Press gently if the skull may be broken.</li>
      <li>Loose flap: put it back in place and cover it.</li>
      <li>Torn-off piece: sterile dressing (dry or moist, by protocol), plastic bag, cool, patient’s name on it. Never directly on ice.</li>
      <li>Exposed eye or brain: moist sterile dressing.</li></ul>` },

    { id: 'eye', h: 'The eye', html: `
      ${fig('face-neck/eye', 'Labeled drawing of the parts of the eye', 'Light passes through cornea, pupil and lens to the retina.')}
      <div class="tw"><table><thead><tr><th>Part</th><th>Job</th></tr></thead><tbody>
      <tr><th>Sclera</th><td>White outer wall</td></tr>
      <tr><th>Cornea</th><td>Clear front window</td></tr>
      <tr><th>Conjunctiva</th><td>Thin lining of the lids and surface. Turns red when irritated</td></tr>
      <tr><th>Iris and pupil</th><td>Colored muscle, and the opening that it controls</td></tr>
      <tr><th>Retina</th><td>Senses light, sends the signal along the optic nerve</td></tr></tbody></table></div>
      <h3>Check</h3>
      <p>Can the patient see? Are the pupils round, equal and reactive? Do both eyes follow your finger in an H? In a patient with a head injury, a changed pupil points to the <b>brain</b>.</p>` },

    { id: 'eye-objects', h: 'Objects in the eye', html: `
      <p><b>Loose speck:</b> flush gently with saline from the nose side outward. On the inner lid you may lift it with a moist sterile swab. <b>Never touch anything stuck to the cornea.</b></p>
      <h3>Impaled object</h3>
      ${steps([['face-neck/ring1', 'Gloved hands wrapping gauze around the fingers', 'Wrap a 2-inch gauze roll around your fingers to make a ring.'],
        ['face-neck/ring2', 'Gloved hands wrapping gauze around the ring', 'Wrap the rest of the roll around the ring.'],
        ['face-neck/ring3', 'Finished gauze ring', 'Continue until the ring is firm.'],
        ['face-neck/ring4', 'Bandage over both eyes with an object held in place', 'Set the ring around the object, protect it with a cup, and bandage <b>both</b> eyes.']])}
      <p>The eyes move together, so covering both keeps the injured one still. Tell the patient what you are doing, because they cannot see.</p>` },

    { id: 'eye-injuries', h: 'Burns and blows to the eye', html: `
      <div class="pair">${fig('face-neck/cannula', 'Cannula prongs flushing both eyes', 'Nasal cannula: flushes both eyes')}${fig('face-neck/shower', 'Woman flushing her eye at an eyewash station', 'Eyewash: injured eye down')}</div>
      <div class="tw"><table style="min-width:640px"><thead><tr><th>Injury</th><th>Clue</th><th>Care</th></tr></thead><tbody>
      <tr><th>Chemical burn</th><td>Pain, tearing</td><td><b>Flush now.</b> 20 minutes for alkali or strong acid. Take out contact lenses</td></tr>
      <tr><th>Heat burn</th><td>Burned lids</td><td>Moist sterile dressing on both eyes</td></tr>
      <tr><th>Light burn</th><td>Welding or snow. Pain begins 3 to 5 hours later</td><td>Moist pad and shield on both eyes, lie down</td></tr>
      <tr><th>Cut eyeball</th><td>Jelly or odd-shaped pupil</td><td><b>No pressure.</b> Moist dressing, shield, cover both eyes</td></tr>
      <tr><th>Eyeball out of its socket</th><td>Visible</td><td>Do not push it back. Moist dressing, shield, lie flat</td></tr>
      <tr><th>Hyphema</th><td>Blood in front of the iris</td><td>Shield, transport</td></tr>
      <tr><th>Blow-out fracture</th><td>Double vision, one eye does not move</td><td>Shield, cover the other eye</td></tr>
      <tr><th>Detached retina</th><td><b>No pain.</b> Flashes, floaters, a shade over the view</td><td>Prompt transport</td></tr></tbody></table></div>
      <div class="pair">${fig('face-neck/hyphema', 'Drawing of an eye with blood in front of the iris', 'Hyphema')}${fig('face-neck/blowout', 'Two eyes pointing in different directions', 'Blow-out fracture: the eyes do not move together')}</div>` },

    { id: 'nose-ear', h: 'Nose and ear', html: `
      <div class="pair">${fig('face-neck/pinch', 'Gloved hand pinching a woman’s nostrils', 'Pinch 15 minutes, leaning forward')}${fig('face-neck/ear', 'Bandage being wrapped over an injured ear', 'Pad behind the ear, then wrap')}</div>
      <ul><li><b>Front nosebleeds</b> are slow and common. <b>Back nosebleeds</b> are heavy, and the blood runs down the throat.</li>
      <li>Clear or pink fluid from the nose or ear: skull base fracture. Cover loosely with sterile gauze.</li>
      <li>Object in a child’s ear: leave it for the hospital.</li>
      <li>Ruptured eardrum: pain, ringing, poor hearing. After a blast, suspect the lungs too.</li></ul>
      <div class="conflict"><h3>Torn-off ear</h3>
      <p><b>On the exam:</b> wrap it in a moist sterile dressing. Bag it, label it and keep it cool.</p>
      <p class="other">Some protocols use a dry sterile dressing.</p></div>` },

    { id: 'face-bones', h: 'Broken face and teeth', html: `
      <div class="tw"><table><thead><tr><th>Fracture</th><th>Signs</th></tr></thead><tbody>
      <tr><th>Lower jaw (mandible)</th><td>Teeth do not line up, numb chin, cannot open the mouth</td></tr>
      <tr><th>Upper jaw (maxilla)</th><td>Massive swelling, facial bones move, teeth do not line up</td></tr>
      <tr><th>Any</th><td>Bleeding in the mouth, loose teeth, trouble swallowing</td></tr></tbody></table></div>
      <h3>Lost tooth</h3>
      <ol><li>Clear the airway, press on the socket.</li><li>Pick up the tooth by the crown, not the root.</li><li>Put it in tooth solution, cold milk or saline.</li><li>Tell the hospital. Best chance is within 1 hour.</li></ol>
      <h3>Object in the cheek</h3>
      <p>Take it out if it bleeds into the airway and you cannot control it. Then press from inside and outside.</p>` },

    { id: 'neck', h: 'Neck', html: `
      ${steps([['face-neck/neck1', 'Gloved finger pressing on a neck wound', 'Press directly on the bleeding point with a gloved finger.'],
        ['face-neck/neck2', 'Airtight dressing placed on a neck wound', 'Cover with an airtight sterile dressing.']])}
      <p>Hold it with roller gauze wrapped <b>under the opposite armpit</b>, never around the neck. Then keep watching the airway, because blood can collect inside the neck.</p>
      <div class="critical"><h3>Crushed larynx</h3><p>Steering wheel, hanging or clothesline injury. Hoarse or lost voice, trouble swallowing, crackling under the skin. The airway can close completely. Oxygen, gentle ventilation, spinal precautions, ALS, immediate transport.</p></div>` }
  ]
});
