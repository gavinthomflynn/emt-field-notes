addNotes('geriatrics', {
  sections: [
    { id: 'aging', h: 'What aging changes', html: `
      <p>Geriatric means <b>65 or older</b>. Confusion is <b>never a normal part of aging</b>. Vague complaints, such as weakness, dizziness or “not feeling right”, can hide something serious.</p>
      <p>An older body can work well day to day but has little in reserve. Illness, blood loss or a simple fracture can use that reserve up.</p>
      <div class="tw"><table style="min-width:640px"><thead><tr><th>System</th><th>What changes</th><th>What it means for you</th></tr></thead><tbody>
      <tr><th>Breathing</th><td>Weaker chest muscles, stiffer chest wall, less elastic lungs. Weaker cough and gag</td><td>Pneumonia and choking are more likely. The body reacts more slowly to low oxygen</td></tr>
      <tr><th>Heart and vessels</th><td>Thicker heart, stiffer arteries, fewer pacemaker cells</td><td>Less able to speed up or tighten vessels in shock. Irregular pulses are common</td></tr>
      <tr><th>Brain and nerves</th><td>Smaller brain, slower reactions, less feeling</td><td>More room for hidden bleeding. Burns and injuries may not hurt as much as you expect</td></tr>
      <tr><th>Senses</th><td>Weaker night vision, trouble hearing high-pitched sounds</td><td>More falls and medicine mix-ups. Speak in a lower tone, not a louder one</td></tr>
      <tr><th>Stomach and bowel</th><td>Less saliva, slower movement</td><td>Choking, reflux, constipation and blockage</td></tr>
      <tr><th>Liver and kidneys</th><td>Less blood flow, slower clearing of drugs</td><td>Normal doses can build up to a harmful level</td></tr>
      <tr><th>Thirst</th><td>Weaker signal</td><td>Dehydration comes on quickly</td></tr>
      <tr><th>Bones and muscle</th><td>Lower bone density (osteoporosis), forward-curved upper spine (kyphosis)</td><td>Fractures after small falls. Extra padding needed</td></tr>
      <tr><th>Skin</th><td>Thin, less fat, less sweat</td><td>Tears easily, forms pressure sores and controls heat poorly</td></tr>
      <tr><th>Immune system</th><td>Slower response</td><td>Infection without a fever</td></tr>
      </tbody></table></div>
      ${fig('geriatrics/arteries', 'Drawing of a normal artery above an artery narrowed by cholesterol, calcium and a clot', 'Atherosclerosis: cholesterol and calcium narrow the artery and a clot can close it. It raises the risk of heart attack, stroke, aneurysm and loss of blood flow to the bowel.', 'narrow')}
      <h3>Not normal aging</h3>
      <p>Confusion, depression, loss of bladder control and tooth loss all come from disease. Do not put them down to age.</p>` },

    { id: 'talking', h: 'Talking with older patients', html: `
      <div class="pair"><div><h3>Do</h3><ul>
      <li>Use the patient’s name. Ask what they like to be called.</li>
      <li>Face them at eye level in good light.</li>
      <li>Have one person ask one question at a time.</li>
      <li>Allow time to answer.</li>
      <li>Check that hearing aids are in and switched on.</li>
      <li>Take hearing aids, glasses and dentures to the hospital, and document them.</li></ul></div>
      <div><h3>Do not</h3><ul>
      <li>Assume the patient is deaf, confused or frail</li>
      <li>Shout. A lower pitch works better</li>
      <li>Say “honey” or “dear”</li>
      <li>Talk about the patient as if they were not there</li>
      <li>Answer for them</li></ul></div></div>
      <p>Many older people fear that they will never come home. Take the fear seriously and explain each step. A worried patient may ask about a pet, a locked door or a spouse. Help with that, and transport gets easier.</p>` },

    { id: 'gems', h: 'The GEMS diamond', html: `
      <p>GEMS lists what to think about with every older patient. It does not replace XABCDE.</p>
      <div class="tw"><table><thead><tr><th></th><th>Stands for</th><th>Ask yourself</th></tr></thead><tbody>
      <tr><th>G</th><td>Geriatric patient</td><td>Could this be an unusual picture of a serious illness?</td></tr>
      <tr><th>E</th><td>Environmental assessment</td><td>Too hot or cold? Trip hazards? Food in the house? Smoke detectors? Odors of urine?</td></tr>
      <tr><th>M</th><td>Medical assessment</td><td>Which conditions and medicines, including over-the-counter pills and herbs?</td></tr>
      <tr><th>S</th><td>Social assessment</td><td>Who helps with eating, dressing, bathing and toileting? Does anyone visit?</td></tr>
      </tbody></table></div>` },

    { id: 'assessment', h: 'Assessment and vital signs', html: `
      <p>Many older people normally have high blood pressure, so a “normal” reading may be low for them.</p>
      <div class="tw"><table><thead><tr><th>Check</th><th>The trap</th><th>What to do</th></tr></thead><tbody>
      <tr><th>Airway</th><td>Dentures, weak gag</td><td>Well-fitting dentures help the mask seal, so leave them. Remove loose ones</td></tr>
      <tr><th>Breathing</th><td>The chest may move little</td><td>Count at the normal adult rate and listen on both sides</td></tr>
      <tr><th>Pulse</th><td>Weak or irregular at the wrist. Slowed by beta blockers</td><td>Try the carotid, gently. Do not trust a normal rate</td></tr>
      <tr><th>Blood pressure</th><td>Often high for years</td><td>Ask what is normal for them</td></tr>
      <tr><th>Capillary refill</th><td>Slow because of poor circulation</td><td>Not reliable. Do not lean on it</td></tr>
      <tr><th>SpO₂</th><td>Wrong with cold or poorly supplied fingers</td><td>Treat the patient, not the number</td></tr>
      <tr><th>Mental status</th><td>Confusion blamed on age</td><td>Ask family or staff what is usual</td></tr>
      <tr><th>Abdomen</th><td>May stay soft with serious injury</td><td>Look for bruising and signs of shock</td></tr>
      </tbody></table></div>
      <h3>Blood pressure on standing</h3>
      <p>Take pulse and blood pressure lying down, then again after the patient has stood for 2 minutes. A systolic drop of about 20 suggests orthostatic hypotension or low volume. Skip this test if the patient has signs of shock, low blood pressure, altered mental status or a possible spinal injury.</p>
      <h3>Shock</h3>
      <p>Pressure drops sooner than in a younger adult and the pulse may stay normal. Control bleeding, give high-concentration oxygen to reach 94% to 98%, keep the patient warm and go. Lay the patient flat unless that makes breathing harder.</p>` },

    { id: 'mental-status', h: 'Delirium, dementia and depression', html: `
      <div class="tw"><table style="min-width:640px"><thead><tr><th></th><th>Delirium</th><th>Dementia</th><th>Depression</th></tr></thead><tbody>
      <tr><th>Onset</th><td>Minutes to days</td><td>Years</td><td>Weeks or longer, often after a loss</td></tr>
      <tr><th>Course</th><td>Often reversible</td><td>Gets worse, usually permanent</td><td>Treatable</td></tr>
      <tr><th>Main sign</th><td>Cannot focus or think clearly</td><td>Loss of memory and thinking skills</td><td>Sad, hopeless, withdrawn</td></tr>
      <tr><th>Causes</th><td>Infection, low oxygen, low sugar, low volume, drugs, withdrawal</td><td>Alzheimer disease, strokes, Parkinson disease</td><td>Loss, isolation, long illness, some medicines</td></tr>
      <tr><th>What you do</th><td>Treat it as an emergency and look for the cause</td><td>Stay calm, use short sentences, keep a familiar person near</td><td>Ask about suicide</td></tr>
      </tbody></table></div>
      <div class="critical"><h3>Four causes of delirium to check now</h3><p>Low oxygen, low blood volume, low blood sugar and low body temperature. Each can kill, and you can start treating each one.</p></div>
      <p>A person with dementia can have delirium too. The clue is a <b>change</b> from their usual state.</p>
      <h3>Suicide</h3>
      <p>Older men have the highest suicide rate of any group in the United States. They give fewer warnings and use more lethal methods. Ask directly: “Are you thinking about suicide?” If yes: “Do you have a plan?” Pass the answer on. An overdose may be a mistake or an attempt, so think of both.</p>` },

    { id: 'chest', h: 'Heart and lung emergencies', html: `
      <h3>Heart attack without chest pain</h3>
      <p>This is most common in older adults, women and people with diabetes. Watch for shortness of breath, upper abdominal pain, nausea, weakness, fainting, sweating, confusion or loss of bladder control.</p>
      <div class="tw"><table style="min-width:680px"><thead><tr><th></th><th>Heart failure</th><th>Pneumonia</th><th>Pulmonary embolism</th></tr></thead><tbody>
      <tr><th>Onset</th><td>May wake the patient at night</td><td>Over days</td><td>Sudden</td></tr>
      <tr><th>Sounds</th><td>Crackles, often both sides</td><td>Rhonchi or crackles, often one area</td><td>May be clear</td></tr>
      <tr><th>Clues</th><td>Sleeps sitting up, swollen ankles, bulging neck veins</td><td>Colored mucus, chills. Fever may be missing. Confusion</td><td>Recent surgery, long bed rest, one swollen painful leg, coughing blood</td></tr>
      <tr><th>Your care</th><td>Sit up, oxygen, ventilate if needed</td><td>Oxygen, mask yourself and the patient</td><td>High-flow oxygen, position of comfort, rapid transport. Be ready for cardiac arrest</td></tr>
      </tbody></table></div>
      ${fig('geriatrics/embolus', 'Drawing of a clot traveling from a leg vein through the heart to a lung artery', 'A pulmonary embolism usually starts as a clot in a leg or pelvic vein. It travels through the right side of the heart and lodges in a lung artery.', 'narrow')}
      <p><b>Left-sided failure</b> backs fluid up into the lungs. <b>Right-sided failure</b> backs it up into the body: neck veins, belly and legs. Left failure is a common cause of right failure, so you may see both.</p>` },

    { id: 'fainting', h: 'Fainting and stroke', html: `
      <p>Assume that fainting in an older adult has a life-threatening cause. Every one of these patients needs a hospital evaluation.</p>
      <ul><li><b>Heart:</b> a pulse that is too fast or too slow, or a heart attack.</li>
      <li><b>Volume and vessels:</b> hidden bleeding, a medicine that widens the vessels, dehydration, standing up quickly.</li>
      <li><b>Brain:</b> stroke or a transient ischemic attack (TIA).</li>
      <li><b>Straining on the toilet:</b> the vagus nerve slows the heart. The patient often recovers before you arrive but still goes to the hospital.</li></ul>
      <h3>Stroke</h3>
      <p>Ask for the last time the patient was known to be well, and write it down. Some centers can remove a clot up to 24 hours after it starts. A TIA looks the same as a stroke, so treat it as one.</p>` },

    { id: 'abdomen', h: 'Abdominal emergencies', html: `
      <div class="tw"><table><thead><tr><th>Problem</th><th>Clues</th></tr></thead><tbody>
      <tr><th>Abdominal aortic aneurysm</th><td>Abdominal pain through to the back, history of high blood pressure, fainting or shock. Sometimes weak pulses in one leg or a pulsing mass</td></tr>
      <tr><th>Upper bleeding</th><td>Vomits blood or material like coffee grounds. Black, tarry stool. Often uses anti-inflammatory pain relievers or alcohol</td></tr>
      <tr><th>Lower bleeding</th><td>Red blood from the rectum</td></tr>
      <tr><th>Peptic ulcer</th><td>Burning upper pain that eases with food, then returns</td></tr>
      <tr><th>Gallbladder</th><td>Right upper pain, sometimes to the shoulder, with fever or yellow skin</td></tr>
      <tr><th>Diverticulitis</th><td>Left lower pain and fever</td></tr>
      <tr><th>Bowel blockage</th><td>No bowel movement, swelling, vomiting</td></tr>
      </tbody></table></div>
      <div class="critical"><p><b>If you see or feel a pulsing mass, stop pressing, and do not let anyone else press on it.</b> Treat for shock and transport at once.</p></div>` },

    { id: 'infection', h: 'Infection and high blood sugar', html: `
      <h3>Infection and sepsis</h3>
      <p>Pneumonia and urinary infections are the usual sources, above all in patients who stay in bed. Expect new confusion, poor appetite, weakness or a fall. A <b>low</b> temperature can be a sign of severe infection.</p>
      <h3>Two diabetic emergencies</h3>
      <div class="tw"><table><thead><tr><th></th><th>HHS (also called HHNS)</th><th>DKA</th></tr></thead><tbody>
      <tr><th>Full name</th><td>Hyperosmolar hyperglycemic state</td><td>Diabetic ketoacidosis</td></tr>
      <tr><th>Usual patient</th><td>Older, type 2 diabetes</td><td>Younger, type 1 diabetes</td></tr>
      <tr><th>Breathing</th><td>No Kussmaul breathing</td><td>Deep, labored Kussmaul breathing</td></tr>
      <tr><th>Glucose</th><td>Usually 600 mg/dL or higher</td><td>High, but varies</td></tr>
      <tr><th>Both</th><td colspan="2">Thirst, heavy urination, dehydration, confusion</td></tr>
      </tbody></table></div>
      <h3>In a nursing facility</h3>
      <p>Ask first: <b>“What is new or different today that made you call?”</b> Then get the patient’s usual mental status, medicine list, allergies and any do-not-resuscitate order.</p>
      <div class="tw"><table><thead><tr><th>Germ</th><th>Where</th><th>Protect yourself</th></tr></thead><tbody>
      <tr><th>MRSA</th><td>Pressure sores, feeding tubes, urinary catheters</td><td>Gloves, hand hygiene, clean equipment</td></tr>
      <tr><th><em>C. difficile</em></th><td>Stool and nearby surfaces, often after antibiotics</td><td>Gown, gloves, <b>soap and water</b>. Alcohol gel does not kill it</td></tr>
      <tr><th>RSV, flu, COVID-19</th><td>Droplets</td><td>Mask yourself and the patient. N95, gloves and eyewear for suspected COVID-19</td></tr>
      </tbody></table></div>` },

    { id: 'medicines', h: 'Medicines', html: `
      <p><b>Polypharmacy</b> means taking many medicines at once. Weaker kidneys and a smaller liver clear them slowly, so a usual dose can become too much.</p>
      <ul><li>Ask about prescriptions, over-the-counter pills <b>and</b> herbs. People often leave out the last two.</li>
      <li>Bring the list or the bottles. Check the pill sorter: are there doses missing, or gone too soon?</li>
      <li>Ask what was started, stopped or changed recently. A new blood pressure medicine can cause a fall.</li>
      <li>Reasons for missed doses include cost, poor sight, memory trouble and lids that are hard to open.</li></ul>
      <div class="tw"><table><thead><tr><th>Medicine</th><th>Why you care</th></tr></thead><tbody>
      <tr><th>Beta blockers</th><td>Hide the fast pulse of shock or dehydration</td></tr>
      <tr><th>Warfarin (Coumadin), apixaban (Eliquis), aspirin</th><td>Bleeding is harder to stop. Head injuries are more dangerous</td></tr>
      <tr><th>Ibuprofen, naproxen, celecoxib</th><td>Stomach bleeding and ulcers</td></tr>
      <tr><th>St. John’s wort</th><td>Reacts with antidepressants</td></tr>
      <tr><th>Ginkgo biloba</th><td>More bleeding with blood thinners</td></tr>
      <tr><th>Grapefruit juice</th><td>Raises the blood level of several drugs</td></tr>
      </tbody></table></div>` },

    { id: 'falls', h: 'Falls and trauma', html: `
      <p>Falls are the <b>leading cause of injury</b>. After trauma, a systolic <b>under 110 at age 65 or older</b> may mean shock.</p>
      <p>Small forces cause large injuries. The risk of death from trauma climbs after age 55, so have a low threshold for a trauma center.</p>
      <h3>Why did the patient fall?</h3>
      <ul><li><b>Before:</b> dizzy, chest pain, sudden weakness, stood up quickly?</li>
      <li><b>During:</b> tripped on something, or cannot remember?</li>
      <li><b>After:</b> how long on the floor? Any new confusion?</li></ul>
      <p>A crash with one car and no clear cause raises the same question. Treat the injury and look for the illness.</p>
      <h3>Head injury</h3>
      ${fig('geriatrics/brain', 'Cross sections of a younger and an older brain, the older one with bleeding under the skull', 'As the brain shrinks, the veins that bridge the gap are stretched and tear easily. Blood can fill the space for days before signs appear.', 'narrow')}
      <p>A subdural bleed can show up hours, days or weeks later as confusion, slurred speech or changing alertness. It can look like a stroke. Ask about blood thinners, alcohol, repeated falls and earlier head injuries.</p>
      <h3>Hip and pelvis</h3>
      <ul><li>With a displaced hip fracture, the leg is usually <b>shorter and turned outward</b>. Pain may be felt in the knee.</li>
      <li>Splint any older patient who falls and has hip or knee pain, even with no deformity.</li>
      <li>Do not use a traction splint. Support the leg as you find it with pillows or blankets, on a scoop stretcher, vacuum mattress or backboard.</li>
      <li>Avoid log rolling a patient with a hip or pelvic fracture.</li>
      <li>Blood loss can be large. Watch for shock.</li></ul>
      <h3>Moving a patient with a curved spine</h3>
      <div class="trio square">
      ${fig('geriatrics/pad-1', 'Folded blankets filling the gap under a patient’s curved upper back and head', 'Fill the gap under the upper back and head.')}
      ${fig('geriatrics/pad-2', 'Blankets supporting an injured leg on a scoop stretcher', 'Support the injured leg in the position found.')}
      ${fig('geriatrics/vacuum', 'Patient carried in a gray vacuum mattress', 'A vacuum mattress molds to the body and is gentler on the skin.')}
      </div>
      <p>If lying flat makes breathing worse, do not force it. Consider a device for a seated patient, and document why. Pad every bony point: a pressure sore can start in 45 minutes.</p>
      <h3>Pressure sore stages</h3>
      <div class="tw"><table><tbody>
      <tr><th>Stage I</th><td>Redness that does not turn pale when pressed</td></tr>
      <tr><th>Stage II</th><td>Blister or open sore in the skin</td></tr>
      <tr><th>Stage III</th><td>Through the fat to the tissue below</td></tr>
      <tr><th>Stage IV</th><td>Down to muscle or bone</td></tr></tbody></table></div>
      <h3>Heat and cold</h3>
      <p>An older person can get heatstroke or hypothermia at temperatures that seem mild, even indoors. Keep the patient covered during your exam.</p>` },

    { id: 'end-of-life', h: 'End of life', html: `
      <div class="tw"><table><thead><tr><th>Document</th><th>What it does</th></tr></thead><tbody>
      <tr><th>Advance directive (living will)</th><td>States the care a person wants if they cannot speak for themselves</td></tr>
      <tr><th>Do not resuscitate (DNR) order</th><td>Tells you not to attempt CPR in cardiac arrest. It must be signed by the patient or legal surrogate and a physician or other licensed provider</td></tr>
      <tr><th>POLST</th><td>Medical orders for a person with a life-threatening illness or poor health</td></tr>
      <tr><th>Health care power of attorney</th><td>Names someone to make medical decisions</td></tr>
      </tbody></table></div>
      <p><b>DNR does not mean do not treat.</b> A living patient still gets oxygen, comfort and kindness. If there is no valid order in front of you, or you are in doubt, begin resuscitation. State rules differ, so follow your protocol.</p>
      <p><b>Palliative care</b> relieves pain and supports the family. It neither speeds up nor delays death.</p>` },

    { id: 'abuse', h: 'Elder abuse and neglect', html: `
      <p>You must report suspected abuse. You do not have to prove it.</p>
      <p>Harm can come from doing something or from failing to do it. It happens at home and in facilities, most often to women over 75. Many victims stay silent because they fear punishment or losing their home.</p>
      <div class="tw"><table><thead><tr><th>Type</th><th>Examples</th></tr></thead><tbody>
      <tr><th>Physical</th><td>Hitting, sexual assault, neglect, poor food, poor hygiene</td></tr>
      <tr><th>Psychological</th><td>Threats, treating the person like a baby, isolation</td></tr>
      <tr><th>Financial</th><td>Stolen valuables, misused money</td></tr>
      </tbody></table></div>
      <h3>Warning signs</h3>
      <ul><li>A caregiver who answers for the patient, does not seem to care, or becomes defensive</li>
      <li>A story that is vague, keeps changing or does not fit the injury</li>
      <li>Bruises on the buttocks, lower back, inner thighs, neck or ears, or in the shape of a hand</li>
      <li>Burns from cigarettes or hot water</li>
      <li>Weight loss, dirty clothing, medicine or money withheld</li></ul>
      <h3>What you do</h3>
      <p>Treat the patient, and talk with them away from the caregiver if you can. Record facts and exact words, not opinions. Tell the hospital staff, and report to the authorities as your local protocol requires. If in doubt, report.</p>` }
  ]
});
