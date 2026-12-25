addNotes('anatomy', {
  sections: [
    { id: 'directions', h: 'Directions and positions', html: `
      <div class="pair">${fig('anatomy/directions', 'A person with directional terms marked', 'Directions start from the patient’s midline.')}${fig('anatomy/planes', 'A person cut by the frontal, sagittal and transverse planes', 'Planes: front and back, left and right, top and bottom.')}</div>
      <div class="tw"><table><thead><tr><th>Term</th><th>Means</th><th>Opposite</th></tr></thead><tbody>
      <tr><th>Anterior (ventral)</th><td>Front</td><td>Posterior (dorsal): back</td></tr>
      <tr><th>Superior</th><td>Nearer the head</td><td>Inferior: nearer the feet</td></tr>
      <tr><th>Medial</th><td>Nearer the midline</td><td>Lateral: farther from the midline</td></tr>
      <tr><th>Proximal</th><td>Nearer the trunk</td><td>Distal: farther from the trunk</td></tr>
      <tr><th>Superficial</th><td>Nearer the skin</td><td>Deep: farther inside</td></tr>
      <tr><th>Unilateral</th><td>One side</td><td>Bilateral: both sides</td></tr>
      <tr><th>Palmar</th><td>Palm of the hand</td><td>Plantar: sole of the foot</td></tr></tbody></table></div>
      ${fig('anatomy/movement', 'Flexion and extension at the elbow, abduction and adduction at the shoulder', 'Flexion bends. Extension straightens. Abduction moves away. Adduction adds back to the body.')}
      <div class="trio plain">${fig('anatomy/supine', 'Patient lying face up', 'Supine.')}${fig('anatomy/prone', 'Patient lying face down', 'Prone.')}${fig('anatomy/recovery', 'Patient lying on the side with the top knee bent', 'Recovery position.')}</div>
      <p><b>Fowler</b> is sitting up: 90 degrees is high Fowler, 45 degrees is semi-Fowler.</p>` },

    { id: 'terms', h: 'Take medical words apart', html: `
      <p>Start at the <b>end</b> of the word, then the beginning, then the middle. Hypo + glyc + emia = low + sugar + blood.</p>
      <div class="tw"><table style="min-width:640px"><thead><tr><th>Beginning</th><th>Means</th><th>Middle</th><th>Means</th><th>End</th><th>Means</th></tr></thead><tbody>
      <tr><td>brady-</td><td>slow</td><td>cardi</td><td>heart</td><td>-emia</td><td>in the blood</td></tr>
      <tr><td>tachy-</td><td>fast</td><td>pneum</td><td>lung, air</td><td>-pnea</td><td>breathing</td></tr>
      <tr><td>hypo-</td><td>low, under</td><td>hepat</td><td>liver</td><td>-itis</td><td>inflammation</td></tr>
      <tr><td>hyper-</td><td>high, over</td><td>nephr, ren</td><td>kidney</td><td>-algia</td><td>pain</td></tr>
      <tr><td>a-, an-</td><td>without</td><td>gastr</td><td>stomach</td><td>-plegia</td><td>paralysis</td></tr>
      <tr><td>dys-</td><td>difficult, painful</td><td>hem</td><td>blood</td><td>-ectomy</td><td>removal</td></tr>
      <tr><td>hemi-</td><td>half</td><td>cyan</td><td>blue</td><td>-ostomy</td><td>made opening</td></tr>
      <tr><td>peri-</td><td>around</td><td>cost</td><td>rib</td><td>-phasia</td><td>speech</td></tr></tbody></table></div>` },

    { id: 'abdomen', h: 'Abdominal quadrants', html: `
      <p>Solid organs <b>bleed</b>. Hollow organs <b>leak</b> and cause infection.</p>
      ${fig('anatomy/organs', 'The four quadrants and the organs inside them', 'Two lines crossing at the navel make four quadrants.', 'narrow')}
      <div class="tw"><table><thead><tr><th>Quadrant</th><th>Main organs</th><th>Think of</th></tr></thead><tbody>
      <tr><th>Right upper</th><td>Liver, gallbladder</td><td>Gallstones, liver injury</td></tr>
      <tr><th>Left upper</th><td>Spleen, stomach</td><td>Ruptured spleen</td></tr>
      <tr><th>Right lower</th><td>Appendix, start of the large intestine</td><td>Appendicitis</td></tr>
      <tr><th>Left lower</th><td>End of the large intestine</td><td>Diverticulitis</td></tr>
      <tr><th>Behind (retroperitoneal)</th><td>Kidneys, pancreas</td><td>Flank or back pain</td></tr></tbody></table></div>
      <div class="tw"><table><thead><tr><th></th><th>Solid</th><th>Hollow</th></tr></thead><tbody>
      <tr><th>Organs</th><td>Liver, spleen, pancreas, kidneys</td><td>Stomach, intestines, gallbladder, bladder</td></tr>
      <tr><th>When injured</th><td>Bleeds heavily</td><td>Spills contents, causing peritonitis</td></tr></tbody></table></div>` },

    { id: 'bones', h: 'Bones and joints', html: `
      <p>Below the lumbar spine are the <b>sacrum</b> (5 vertebrae) and the <b>coccyx</b> (4).</p>
      <div class="pair">${fig('anatomy/spine', 'The vertebral column and its five sections', 'The spine has 33 vertebrae.')}${fig('anatomy/skeleton', 'The skeleton', 'The skeleton has 206 bones.')}</div>
      <p><b>Breakfast at 7, lunch at 12, dinner at 5:</b> 7 cervical, 12 thoracic, 5 lumbar.</p>
      <div class="pair">${fig('anatomy/thorax', 'The rib cage', 'Twelve pairs of ribs.')}${fig('anatomy/pelvis', 'The pelvis with the large vessels running through it', 'Large vessels cross the pelvis, so a fracture can bleed heavily.')}</div>
      ${fig('anatomy/skull', 'The bones of the skull from the front and below', 'The spinal cord leaves the skull through the foramen magnum.')}
      ${fig('anatomy/joint', 'Inside a knee joint, and its ligaments and tendons', 'Ligament: bone to bone. Tendon: muscle to bone. Cartilage: cushion.')}
      <div class="tw"><table><thead><tr><th>Muscle</th><th>Where</th><th>Control</th></tr></thead><tbody>
      <tr><th>Skeletal</th><td>Attached to bone</td><td>Voluntary</td></tr>
      <tr><th>Smooth</th><td>Vessels, bronchi, intestines</td><td>Involuntary</td></tr>
      <tr><th>Cardiac</th><td>Heart only</td><td>Involuntary, makes its own beat</td></tr></tbody></table></div>` },

    { id: 'nerves', h: 'Brain and nerves', html: `
      ${fig('anatomy/brain', 'The cerebrum, cerebellum and brainstem', 'Three main parts of the brain.', 'narrow')}
      <div class="tw"><table><thead><tr><th>Part</th><th>Controls</th></tr></thead><tbody>
      <tr><th>Cerebrum</th><td>Thought, speech, movement, senses. Each half controls the <b>opposite</b> side of the body</td></tr>
      <tr><th>Cerebellum</th><td>Balance and coordination</td></tr>
      <tr><th>Brainstem</th><td>Breathing, heart rate, blood pressure, consciousness</td></tr></tbody></table></div>
      <div class="tw"><table><thead><tr><th></th><th>Sympathetic</th><th>Parasympathetic</th></tr></thead><tbody>
      <tr><th>Job</th><td>Fight or flight</td><td>Rest and digest</td></tr>
      <tr><th>Heart</th><td>Faster, stronger</td><td>Slower, weaker</td></tr>
      <tr><th>Bronchi</th><td>Open</td><td>Narrow</td></tr>
      <tr><th>Skin vessels</th><td>Narrow: pale, cool, clammy</td><td>Open</td></tr></tbody></table></div>
      <div class="tw"><table><thead><tr><th>Receptor</th><th>Where</th><th>Effect</th></tr></thead><tbody>
      <tr><th>Alpha-1</th><td>Vessels</td><td>Narrow, so pressure rises</td></tr>
      <tr><th>Beta-1</th><td>Heart (you have 1)</td><td>Faster and stronger</td></tr>
      <tr><th>Beta-2</th><td>Lungs (you have 2)</td><td>Bronchi open</td></tr></tbody></table></div>` },

    { id: 'body', h: 'Other systems', html: `
      <div class="tw"><table><thead><tr><th>Part</th><th>What to know</th></tr></thead><tbody>
      <tr><th>Red blood cells</th><td>Carry oxygen</td></tr>
      <tr><th>White blood cells</th><td>Fight infection</td></tr>
      <tr><th>Platelets</th><td>Start clots</td></tr>
      <tr><th>Plasma</th><td>The liquid part</td></tr>
      <tr><th>Skin</th><td>Protects, controls temperature, senses. Epidermis is on top, dermis below, then fat</td></tr>
      <tr><th>Pancreas</th><td>Makes insulin (lowers blood glucose), glucagon (raises it) and digestive enzymes</td></tr>
      <tr><th>Adrenal glands</th><td>Make epinephrine. They sit on the kidneys</td></tr>
      <tr><th>Kidneys</th><td>Filter blood, make urine, help control blood pressure</td></tr>
      <tr><th>Liver</th><td>Makes bile and clotting proteins, clears toxins, stores sugar</td></tr></tbody></table></div>
      <ul><li><b>Tidal volume</b> is one normal breath, about 500 mL in an adult.</li>
      <li><b>Minute volume</b> = tidal volume × breathing rate. Fast, shallow breathing can still move too little air.</li>
      <li><b>Arteries</b> carry blood away from the heart. <b>Veins</b> bring it back.</li></ul>
      <p>For more, see <a href="#/notes/airway/anatomy">Airway</a> and <a href="#/notes/cardiovascular/heart">how the heart works</a>.</p>` },

    { id: 'life', h: 'Life span', html: `
      <div class="tw"><table><thead><tr><th>Stage</th><th>Age</th><th>Remember</th></tr></thead><tbody>
      <tr><th>Neonate</th><td>Birth to 1 month</td><td>Head is 25% of body weight</td></tr>
      <tr><th>Infant</th><td>1 month to 1 year</td><td>Belly breather. Weight triples by 1 year</td></tr>
      <tr><th>Toddler</th><td>1 to 3 years</td><td>Fears separation</td></tr>
      <tr><th>Preschooler</th><td>3 to 6 years</td><td>May blame an injury on something they did</td></tr>
      <tr><th>School age</th><td>6 to 12 years</td><td>Can answer questions</td></tr>
      <tr><th>Adolescent</th><td>12 to 18 years</td><td>Wants privacy</td></tr>
      <tr><th>Early adult</th><td>19 to 40 years</td><td>Peak fitness</td></tr>
      <tr><th>Middle adult</th><td>41 to 60 years</td><td>Heart disease, vision and hearing change</td></tr>
      <tr><th>Older adult</th><td>61 and up (geriatric care: 65)</td><td>Stiff vessels, weaker lungs, less reserve</td></tr></tbody></table></div>
      ${fig('anatomy/fontanelles', 'The soft spots on an infant’s skull', 'Sunken soft spot: dehydration. Bulging: pressure inside the skull.')}
      <p>The back soft spot closes by 3 months and the front one between 9 and 18 months.</p>
      <p>As people grow older, pulse and breathing rates <b>fall</b> and blood pressure <b>rises</b>. See <a href="#/notes/pediatrics/vitals">vital signs by age</a> and <a href="#/notes/geriatrics/aging">Geriatrics</a>.</p>` }
  ]
});
