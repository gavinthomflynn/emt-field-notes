addNotes('chest', {
  sections: [
    { id: 'assess', h: 'Find the problem fast', html: `
      <p>Penetrating wounds in the back are easy to miss. Check the neck veins <b>before the collar goes on</b>.</p>
      <div class="tw"><table><thead><tr><th>Look</th><th>Listen</th><th>Feel</th></tr></thead><tbody>
      <tr><td>Wounds, front and back</td><td>Both sides: equal?</td><td>Tenderness, broken ribs</td></tr>
      <tr><td>Equal rise of the chest</td><td>Sucking or bubbling</td><td>Crackling under the skin (air)</td></tr>
      <tr><td>Neck veins, blue lips</td><td>Muffled heart</td><td>Pulse: fast, weak, irregular?</td></tr></tbody></table></div>
      <p><b>Signs of chest injury:</b> pain that is worse with a breath, trouble breathing, coughing blood, one side not moving, falling SpO₂.</p>
      <p>Breathing under 10 or over 20 may not be enough. Fast shallow breaths because of pain move little air.</p>
      <p>Always assume that a wound below the nipples may also be in the abdomen, because the diaphragm moves with each breath.</p>` },

    { id: 'pneumo', h: 'Air in the chest', html: `
      ${fig('chest/pneumo', 'Drawing of air between the pleural layers and a collapsed lung', 'Simple pneumothorax: air gets between lung and chest wall, and the lung collapses.')}
      <h3>Open pneumothorax (sucking chest wound)</h3>
      <div class="pair">${fig('chest/sucking', 'Drawing of air passing in and out of a chest wound', 'Air enters through the hole instead of the mouth')}${fig('chest/vented', 'Vented chest seal placed on a chest', 'Vented seal: air can leave but not enter')}</div>
      <ol><li>Cover the hole with your gloved hand.</li><li>High-flow oxygen.</li><li>Vented chest seal over the hole.</li><li>Look for a second hole, and seal it.</li><li>Watch for tension.</li></ol>
      <div class="conflict"><h3>Sealing an open chest wound</h3>
      <p><b>On the exam:</b> choose the vented chest seal. If it is not an option, choose an airtight dressing taped on three sides, so that air can leave.</p>
      <p class="other">You may also see all four sides taped, with one side lifted if the patient gets worse.</p></div>
      ${fig('chest/three', 'Dressing taped on three sides of a chest wound', 'Taped on three sides, with the fourth left open', 'narrow')}` },

    { id: 'tension', h: 'Tension pneumothorax', html: `
      ${fig('chest/tension', 'Labeled drawing of a tension pneumothorax pressing on heart and other lung', 'Trapped air crushes the lung, then the heart and great vessels.')}
      <div class="critical"><h3>Act on these</h3><p>Rapidly worse breathing, fast pulse, falling SpO₂, <b>no or very faint breath sounds on one side</b>, low blood pressure. The bag becomes hard to squeeze.</p></div>
      <ul><li>If there is a dressing on a wound: <b>lift one side</b>, let the air out, seal again.</li>
      <li>No wound: call ALS for a needle, or go to the closest hospital, whichever is faster.</li>
      <li>High-flow oxygen. Assist breathing gently only if needed, because pressure adds air.</li>
      <li>Do not wait for a shifted windpipe. It is late.</li></ul>` },

    { id: 'blood', h: 'Blood in the chest and around the heart', html: `
      <p><b>Beck triad</b> means tamponade: full neck veins, muffled heart, narrowing pulse pressure. Both lungs sound clear.</p>
      <div class="pair">${fig('chest/hemo', 'Drawings of blood in the pleural space, and of blood with air', 'Hemothorax, and with air: hemopneumothorax')}${fig('chest/tamponade', 'Drawings of a normal heart and one squeezed by fluid', 'Tamponade: the heart cannot fill')}</div>
      <h3>Tell them apart</h3>
      <div class="tw"><table style="min-width:640px"><thead><tr><th></th><th>Tension pneumothorax</th><th>Hemothorax</th><th>Tamponade</th></tr></thead><tbody>
      <tr><th>Breath sounds</th><td>Absent on one side</td><td>Decreased on one side</td><td><b>Equal</b></td></tr>
      <tr><th>Neck veins</th><td>May be full</td><td><b>Flat</b></td><td>Full</td></tr>
      <tr><th>Heart sounds</th><td>Normal</td><td>Normal</td><td><b>Muffled</b></td></tr>
      <tr><th>Blood pressure</th><td>Falls quickly</td><td>Falls with blood loss</td><td>Top and bottom numbers <b>come closer</b></td></tr>
      <tr><th>Needs</th><td>Needle by ALS</td><td>Surgeon</td><td>Drainage in the hospital</td></tr></tbody></table></div>
      <p>For all three: oxygen, support breathing, treat shock, go fast.</p>` },

    { id: 'ribs', h: 'Ribs and lung', html: `
      <p><b>Flail chest:</b> 2 or more neighboring ribs broken in 2 or more places.</p>
      ${fig('chest/flail', 'Labeled drawing of a rib cage with a flail segment', 'A flail segment is loose from the rest of the chest wall.', 'narrow')}
      <p><b>Paradoxical motion:</b> the loose part goes in when the patient breathes in, and out when they breathe out. It is a late sign, so its absence does not rule out a flail chest.</p>
      <ul><li>Oxygen, and bag-mask ventilation if breathing is poor.</li>
      <li><b>Do not</b> splint the chest with bulky dressings or tape. This is old advice.</li>
      <li>Expect a <b>bruised lung</b> underneath. It gets worse over hours.</li>
      <li>Broken upper ribs mean a very hard hit. Broken lower ribs: think of liver and spleen.</li>
      <li>In children the ribs bend. A serious lung injury may show no fracture.</li></ul>` },

    { id: 'heart', h: 'Heart, great vessels and crushing', html: `
      <div class="tw"><table style="min-width:640px"><thead><tr><th>Injury</th><th>Clue</th><th>Care</th></tr></thead><tbody>
      <tr><th>Bruised heart</th><td>Steering wheel. Irregular pulse, pain like a heart attack</td><td>Oxygen, watch pulse and blood pressure, transport</td></tr>
      <tr><th>Commotio cordis</th><td>Ball or fist to the chest, <b>sudden cardiac arrest</b></td><td>CPR and early AED</td></tr>
      <tr><th>Torn aorta</th><td>Violent stop, shock without outside bleeding</td><td>Fast transport. Often deadly at once</td></tr>
      <tr><th>Traumatic asphyxia</th><td>Chest crushed. Blue face and neck, full neck veins, bloodshot eyes</td><td>Support breathing, oxygen, go</td></tr></tbody></table></div>` }
  ]
});
