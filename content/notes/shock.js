addNotes('shock', {
  sections: [
    { id: 'perfusion', h: 'What shock is', html: `
      ${fig('shock/triangle', 'The perfusion triangle of heart, blood vessels and blood', 'The perfusion triangle. If one side fails, the other two try to make up for it.', 'narrow')}
      <p>Cells need oxygen and glucose brought in and waste carried away. When flow drops, the body releases epinephrine and norepinephrine. The heart beats faster and harder, and the vessels in the skin and gut tighten to save the <b>heart, brain and lungs</b>. That is why the skin turns pale and cool first.</p>
      <p><b>Pulse pressure</b> is systolic minus diastolic. It narrows early in blood loss.</p>` },

    { id: 'stages', h: 'Early and late shock', html: `
      <p>Falling blood pressure is a <b>late sign</b>, above all in children.</p>
      <div class="tw"><table><thead><tr><th></th><th>Compensated (early)</th><th>Decompensated (late)</th></tr></thead><tbody>
      <tr><th>Mental state</th><td>Anxious, restless, sense of doom</td><td>Confused, sleepy, unresponsive</td></tr>
      <tr><th>Blood pressure</th><td><b>Normal</b>, pulse pressure narrows</td><td><b>Systolic under 90</b> in an adult</td></tr>
      <tr><th>Pulse</th><td>Fast, weak</td><td>Thready, or absent at the wrist</td></tr>
      <tr><th>Skin</th><td>Pale, cool, sweaty</td><td>Gray, mottled or blue</td></tr>
      <tr><th>Breathing</th><td>Fast, shallow</td><td>Labored or irregular</td></tr>
      <tr><th>Other</th><td>Thirst, nausea, slow capillary refill in a child</td><td>Dull eyes, wide pupils, little urine</td></tr></tbody></table></div>
      <p>In <b>irreversible</b> shock the organs are dying, and treatment no longer works. You cannot tell in the field, so treat everyone early.</p>` },

    { id: 'types', h: 'Types of shock', html: `
      ${fig('shock/causes', 'Three drawings of pump failure, low fluid volume and poor vessel function', 'Three causes: a weak pump, too little fluid, or vessels that are too wide.', 'narrow')}
      <div class="tw"><table style="min-width:760px"><thead><tr><th>Type</th><th>What fails</th><th>Clues</th><th>Care beyond the basics</th></tr></thead><tbody>
      <tr><th>Hypovolemic</th><td>Fluid: bleeding, burns, vomiting, diarrhea</td><td>Fast weak pulse, pale cool sweaty skin, flat neck veins</td><td>Stop the bleeding. Keep warm</td></tr>
      <tr><th>Cardiogenic</th><td>Pump: usually a heart attack</td><td>Chest pain, weak irregular pulse, crackles</td><td>Position that eases breathing. <b>No nitroglycerin</b></td></tr>
      <tr><th>Obstructive</th><td>Flow is blocked: tension pneumothorax, tamponade, pulmonary embolism</td><td>Bulging neck veins, short of breath</td><td>ALS and rapid transport</td></tr>
      <tr><th>Septic</th><td>Pipes: infection widens the vessels and makes them leak</td><td>Fever or warm skin, fast pulse, low pressure</td><td>Warn the hospital early</td></tr>
      <tr><th>Neurogenic</th><td>Pipes: a high spinal injury cuts the nerve signal</td><td><b>Slow or normal pulse, warm dry skin</b> below the injury</td><td>Spinal motion restriction, warmth</td></tr>
      <tr><th>Anaphylactic</th><td>Pipes, and the airway</td><td>Hives, swelling, wheezing</td><td><b>Epinephrine</b> into the thigh</td></tr>
      <tr><th>Psychogenic</th><td>Pipes: sudden brief widening</td><td>Fainting, quick recovery</td><td>Lay flat. Look for injury and other causes</td></tr></tbody></table></div>
      ${fig('shock/neurogenic', 'Spinal injury with a normal vessel beside a widened one', 'Neurogenic shock: vessels below the injury open wide, and blood pools.', 'narrow')}` },

    { id: 'obstructive', h: 'Tension pneumothorax or tamponade', html: `
      <div class="pair">
      ${fig('shock/tension', 'Air under pressure pushing the heart and other lung to one side', 'Tension pneumothorax: trapped air squeezes the heart and great vessels.')}
      ${fig('shock/tamponade', 'Normal heart beside a heart squeezed by fluid in its sac', 'Tamponade: fluid in the sac stops the heart from filling.')}
      </div>
      <div class="tw"><table><thead><tr><th></th><th>Tension pneumothorax</th><th>Cardiac tamponade</th></tr></thead><tbody>
      <tr><th>Breath sounds</th><td><b>Weak or absent on one side</b></td><td>Equal</td></tr>
      <tr><th>Heart sounds</th><td>Normal</td><td><b>Muffled</b></td></tr>
      <tr><th>Neck veins</th><td>Bulging</td><td>Bulging</td></tr>
      <tr><th>Trachea</th><td>May shift away, very late</td><td>In the middle</td></tr>
      <tr><th>Pulse pressure</th><td>Falls with the blood pressure</td><td>Narrows</td></tr></tbody></table></div>
      <p><b>Beck triad</b> for tamponade: muffled heart sounds, bulging neck veins, narrowing pulse pressure. Both need care that you cannot give, so call ALS early and do not wait on scene.</p>` },

    { id: 'care', h: 'Care for shock', html: `
      <ol><li><b>Stop severe bleeding first</b>, even before the airway.</li>
      <li>Open the airway. Give oxygen to reach 94 to 98%. Ventilate if breathing is not good enough.</li>
      <li>Lay the patient flat. If that makes breathing hard, as in cardiogenic shock, let them sit up.</li>
      <li>Keep them warm with blankets over and <b>under</b> them. No hot water bottles or heating pads: they widen the vessels and lower the pressure.</li>
      <li>Nothing to eat or drink.</li>
      <li>Transport. Splint and do the rest on the way. For major trauma, aim to leave within 10 minutes.</li>
      <li>Take vital signs every 5 minutes.</li></ol>
      <div class="warn"><h3>Expect shock before you see it</h3><p>Several broken bones, a hard blow to the belly or chest, a spinal injury, a severe infection, large burns, a major heart attack or anaphylaxis.</p></div>` },

    { id: 'ages', h: 'Children and older adults', html: `
      <p><b>Children</b> can be in shock after losing about 25% of their blood while their pressure still looks normal. When it falls, they crash. Trust the fast pulse, slow capillary refill, pale skin and quiet behavior. Lowest normal systolic from 1 to 10 years: <b>70 + (2 × age)</b>.</p>
      <p>Vomiting and diarrhea are common causes. Look for few wet diapers, sunken eyes, a sunken soft spot and no tears.</p>
      <p><b>Older adults</b> compensate poorly. Beta blockers can keep the pulse slow, and a patient who is usually at 160 may be in shock at 110. Ask what is normal.</p>` }
  ]
});
