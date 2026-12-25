addNotes('gi-urologic', {
  sections: [
    { id: 'acute', h: 'The acute abdomen', html: `
      <p>You do not need the exact cause. Find <b>shock, bleeding and a rigid belly</b>.</p>
      <p><b>Acute abdomen</b> means sudden belly pain. The cause may be anything from gas to a ruptured artery. <b>Peritonitis</b> is irritation of the lining of the abdomen by blood, pus, stomach acid or stool.</p>
      <div class="tw"><table><thead><tr><th>Kind of pain</th><th>Feels like</th><th>Why</th></tr></thead><tbody>
      <tr><th>Visceral</th><td>Deep, hard to point to</td><td>An organ is stretched or irritated</td></tr>
      <tr><th>Parietal</th><td>Sharp, one spot, worse with movement</td><td>The lining of the abdomen is irritated</td></tr>
      <tr><th>Referred</th><td>Felt somewhere else</td><td>Shared nerve pathways</td></tr></tbody></table></div>
      ${fig('gi-urologic/referred', 'Pain signals from the gallbladder felt in the right shoulder', 'Referred pain: the gallbladder can hurt in the right shoulder.', 'narrow')}
      <p>Swelling and vomiting can mean that the intestine has stopped working (ileus). Fluid shifting into the belly can cause shock with no visible bleeding.</p>` },

    { id: 'where', h: 'Where does it hurt?', html: `
      <div class="tw"><table style="min-width:680px"><thead><tr><th>Condition</th><th>Pain</th><th>Other clues</th></tr></thead><tbody>
      <tr><th>Appendicitis</th><td>Around the navel, then right lower</td><td>Nausea, no appetite, fever, hurts when you let go (rebound)</td></tr>
      <tr><th>Gallbladder (cholecystitis)</th><td>Right upper, to right shoulder</td><td>About 30 minutes after a fatty meal, often at night</td></tr>
      <tr><th>Pancreatitis</th><td>Upper belly, through to the back</td><td>Gallstones or heavy drinking. Worse after eating</td></tr>
      <tr><th>Ulcer</th><td>Upper middle, burning</td><td>Eases with food, returns 2 to 3 hours later. NSAID use</td></tr>
      <tr><th>Diverticulitis</th><td>Left lower</td><td>Fever, chills, constipation</td></tr>
      <tr><th>Kidney stone</th><td>Flank, to the groin</td><td>Severe, restless, blood in urine</td></tr>
      <tr><th>Bladder infection</th><td>Low middle</td><td>Urgent, frequent urination, blood in urine</td></tr>
      <tr><th>Aortic aneurysm</th><td>Back and lower belly, tearing</td><td>Older adult, shock, unequal foot pulses</td></tr>
      <tr><th>Strangulated hernia</th><td>At the lump</td><td>Lump will not go back in, red or blue skin</td></tr></tbody></table></div>
      <div class="critical"><h3>Aortic aneurysm</h3><p>The main artery is weak and may burst. Handle gently, do not press on a pulsing mass, treat for shock and go.</p></div>
      <p>Lower belly pain in a woman who could be pregnant: think <a href="#/notes/obstetrics/bleeding">ectopic pregnancy</a>. Upper belly pain can also be a <a href="#/notes/cardiovascular/acs">heart attack</a>.</p>` },

    { id: 'bleeding', h: 'Bleeding in the gut', html: `
      <div class="tw"><table><thead><tr><th></th><th>Upper</th><th>Lower</th></tr></thead><tbody>
      <tr><th>Vomit</th><td>Bright red or like coffee grounds</td><td>Usually none</td></tr>
      <tr><th>Stool</th><td>Black, sticky, foul (melena)</td><td>Bright red or maroon</td></tr>
      <tr><th>Causes</th><td>Ulcer, varices, Mallory-Weiss tear</td><td>Diverticulosis, hemorrhoids, cancer</td></tr></tbody></table></div>
      <ul><li><b>Esophageal varices:</b> swollen veins from liver disease. They can burst and kill within minutes. Suction and airway first.</li>
      <li><b>Mallory-Weiss tear:</b> a tear from violent vomiting or coughing.</li>
      <li><b>Gastroenteritis:</b> vomiting and diarrhea. The danger is dehydration and shock.</li></ul>
      <p>Vomiting blood? Gloves, gown, mask and eye protection. Sit the patient up, or turn them on one side if drowsy.</p>
      <p><b>C. diff</b> diarrhea: wash with soap and water. Alcohol gel does not kill it.</p>` },

    { id: 'exam', h: 'Examine and treat', html: `
      ${fig('gi-urologic/palpate', 'Gloved hand pressing gently on the abdomen', 'Press gently, one quadrant at a time.')}
      <ol><li>Patient flat with knees bent, unless there is trauma.</li>
      <li><b>Look:</b> swelling, bruises, scars, pulsing.</li>
      <li>Ask where it hurts most.</li>
      <li><b>Feel</b> all four quadrants, painful one <b>last</b>.</li>
      <li>Note soft or rigid, guarding, and pain when you let go.</li></ol>
      <p>A patient with peritonitis lies still. A patient with a kidney stone usually cannot. Drawn-up knees suggest an irritated lining.</p>
      <h3>Care</h3>
      <ul><li>Airway ready for vomiting. Oxygen if needed.</li><li>Nothing to eat or drink.</li><li>Position of comfort. Flat and warm if in shock.</li><li>Gentle, prompt transport. ALS for shock or severe pain.</li></ul>
      <p><b>Older adults</b> may have little pain, no fever and a soft belly with a serious problem. <b>Children</b> dry out quickly: ask about wet diapers and tears.</p>` },

    { id: 'kidney', h: 'Kidneys and dialysis', html: `
      <div class="tw"><table><thead><tr><th></th><th>Acute kidney injury</th><th>Chronic kidney disease</th></tr></thead><tbody>
      <tr><th>Onset</th><td>Days</td><td>Months to years</td></tr>
      <tr><th>Cause</th><td>Shock, dehydration, sepsis, drugs</td><td>Diabetes, high blood pressure</td></tr>
      <tr><th>Recovery</th><td>Often, if treated early</td><td>No. Dialysis or transplant</td></tr></tbody></table></div>
      <div class="pair">${fig('gi-urologic/dialysis', 'Arm connected to a hemodialysis machine', 'Hemodialysis: blood leaves through a fistula in the arm')}${fig('gi-urologic/peritoneal', 'Patient at home connected to a bag of dialysis fluid', 'Peritoneal dialysis: fluid goes in and out of the belly')}</div>
      <div class="warn"><h3>Missed dialysis</h3><p>Fluid and waste build up. Expect weakness, swelling, trouble breathing from fluid in the lungs, and dangerous heart rhythms.</p></div>
      <ul><li>Use the <b>other arm</b> for blood pressure.</li>
      <li>Trouble breathing: sit up, oxygen. Shock: lay flat.</li>
      <li><b>Bleeding fistula:</b> firm fingertip pressure on the site. If it will not stop, a tourniquet.</li>
      <li>Peritoneal dialysis with belly pain and fever: suspect infection.</li>
      <li>Choose a hospital that does dialysis if you can.</li></ul>
      <p>A bladder catheter is a common source of infection. Leave it in place.</p>` }
  ]
});
