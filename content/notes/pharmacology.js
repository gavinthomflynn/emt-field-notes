addNotes('pharmacology', {
  sections: [
    { id: 'drugs', h: 'The eight main medicines', html: `
      <p>The full table, with a switch to hide each column, is on the <a href="#/drugs">Drugs page</a>. This is the short version.</p>
      <div class="tw"><table style="min-width:620px"><thead><tr><th>Medicine</th><th>Think of it for</th><th>Adult dose</th><th>Stop if</th></tr></thead><tbody>
      <tr><th>Aspirin</th><td>Possible heart attack</td><td>324 mg, chewed</td><td>Allergy, active bleeding</td></tr>
      <tr><th>Nitroglycerin</th><td>Chest pain, prescribed to this patient</td><td>0.4 mg under the tongue</td><td>Low pressure, erectile dysfunction drug</td></tr>
      <tr><th>Oxygen</th><td>Low oxygen, distress, shock</td><td>By device</td><td>No absolute reason</td></tr>
      <tr><th>Albuterol</th><td>Wheezing</td><td>2.5 mg by nebulizer</td><td>Allergy, abnormal heart rhythm</td></tr>
      <tr><th>Ipratropium</th><td>Wheezing, often with albuterol</td><td>0.5 mg by nebulizer</td><td>Allergy</td></tr>
      <tr><th>Epinephrine</th><td>Anaphylaxis, severe asthma</td><td>0.3 mg into the thigh</td><td>Nothing in a true emergency</td></tr>
      <tr><th>Naloxone</th><td>Opioid overdose with poor breathing</td><td>2 mg, half in each nostril</td><td>Allergy (rare)</td></tr>
      <tr><th>Oral glucose</th><td>Low glucose, usually under 60, awake</td><td>One tube, 15 to 25 g</td><td>Cannot swallow</td></tr>
      </tbody></table></div>
      <p>EMTs may also give over-the-counter medicine by mouth for pain or fever, such as acetaminophen or ibuprofen, and antidote auto-injectors after a chemical exposure.</p>` },

    { id: 'words', h: 'The words that get tested', html: `
      <div class="tw"><table><thead><tr><th>Word</th><th>Meaning</th><th>Example</th></tr></thead><tbody>
      <tr><th>Pharmacodynamics</th><td>What the drug does to the body</td><td>Albuterol opens the airways</td></tr>
      <tr><th>Pharmacokinetics</th><td>What the body does to the drug</td><td>The liver breaks it down</td></tr>
      <tr><th>Agonist</th><td>Switches a receptor on</td><td>Epinephrine, albuterol</td></tr>
      <tr><th>Antagonist</th><td>Blocks a receptor</td><td>Naloxone</td></tr>
      <tr><th>Indication</th><td>A reason to give it</td><td>Chest pain, for aspirin</td></tr>
      <tr><th>Absolute contraindication</th><td>Never give it</td><td>Very low blood pressure, for nitroglycerin</td></tr>
      <tr><th>Relative contraindication</th><td>Weigh the risk and the benefit</td><td>Glaucoma, for epinephrine in anaphylaxis</td></tr>
      <tr><th>Unintended effect</th><td>Unwanted, low risk</td><td>Mild headache after nitroglycerin</td></tr>
      <tr><th>Untoward effect</th><td>Unwanted and harmful</td><td>Low blood pressure after nitroglycerin</td></tr>
      <tr><th>Onset, peak, duration</th><td>When it starts, is strongest, and how long it lasts</td><td>Naloxone may wear off before the opioid</td></tr>
      </tbody></table></div>
      <p><b>Generic name:</b> lower case, one per drug (naloxone). <b>Trade name:</b> capital letter, may be several (Narcan). Learn both, because a pill bottle may show either one.</p>` },

    { id: 'routes', h: 'Routes and speed', html: `
      <div class="tw"><table><thead><tr><th>Route</th><th>Where it goes</th><th>Speed</th><th>Your example</th></tr></thead><tbody>
      <tr><th>IV, IO</th><td>Vein, bone marrow</td><td>Immediate</td><td>Not an EMT route</td></tr>
      <tr><th>Inhaled</th><td>Lungs</td><td>Rapid</td><td>Oxygen, albuterol</td></tr>
      <tr><th>Intranasal (IN)</th><td>Lining of the nose</td><td>Rapid</td><td>Naloxone</td></tr>
      <tr><th>Sublingual (SL)</th><td>Under the tongue</td><td>Rapid</td><td>Nitroglycerin</td></tr>
      <tr><th>Rectal (PR)</th><td>Rectum</td><td>Rapid</td><td>A family’s seizure medicine</td></tr>
      <tr><th>Intramuscular (IM)</th><td>Muscle</td><td>Moderate</td><td>Epinephrine</td></tr>
      <tr><th>Subcutaneous</th><td>Fat under the skin</td><td>Slow</td><td>A patient’s insulin</td></tr>
      <tr><th>Transdermal</th><td>Through the skin</td><td>Slow</td><td>Nitroglycerin or fentanyl patch</td></tr>
      <tr><th>Oral (PO)</th><td>Stomach</td><td>Slow, up to 1 hour</td><td>Aspirin</td></tr>
      </tbody></table></div>
      <ul><li>Shock slows absorption from muscle and skin.</li>
      <li>Shake an inhaler or a suspension before use. Do <b>not</b> shake nitroglycerin spray.</li>
      <li>Wear gloves with nitroglycerin and patches. Your skin absorbs them too.</li>
      <li>A patch keeps releasing medicine. Tell medical control about it, and follow protocol on removing it.</li></ul>` },

    { id: 'rights', h: 'The rights and the cross-check', html: `
      <p>You need an <b>order</b> for every medicine: a protocol (standing order) or a direct order from medical control. Repeat a direct order back. After the dose, reassess vital signs within 5 minutes.</p>
      <div class="tw"><table><thead><tr><th>Right</th><th>What you check</th></tr></thead><tbody>
      <tr><th>Patient</th><td>Is the medicine prescribed to this person?</td></tr>
      <tr><th>Medication and indication</th><td>Right drug, right reason, no contraindication</td></tr>
      <tr><th>Dose</th><td>Do the math, and have a partner confirm it</td></tr>
      <tr><th>Route</th><td>Matches the order. A nitroglycerin capsule to swallow cannot replace an under-the-tongue tablet</td></tr>
      <tr><th>Time</th><td>Not expired, clear, and the right gap between doses</td></tr>
      <tr><th>Documentation</th><td>Drug, dose, route, time, vital signs before and after, response</td></tr>
      </tbody></table></div>
      <p>Longer lists add three: right <b>education</b>, right <b>to refuse</b>, and right <b>response and evaluation</b>.</p>
      <h3>Say it out loud</h3>
      <ol><li>You: “Med check.” Partner: “Ready.”</li>
      <li>You: “I am going to give [drug, dose, route] for [reason].”</li>
      <li>Partner: “Contraindications?” You answer.</li>
      <li>Partner: “Volume?” You show the container and the dose.</li>
      <li>Partner: “Give it.”</li></ol>
      <h3>Who is giving it?</h3>
      <ul><li><b>Peer-assisted:</b> to yourself or your partner, such as a nerve agent antidote.</li>
      <li><b>Patient-assisted:</b> you help the patient take their own medicine, such as nitroglycerin or an inhaler.</li>
      <li><b>EMT-administered:</b> you give it, such as oxygen, oral glucose, aspirin or naloxone.</li></ul>` },

    { id: 'math', h: 'Dose math', html: `
      <div class="tw"><table><thead><tr><th>Question</th><th>Work</th><th>Answer</th></tr></thead><tbody>
      <tr><td>324 mg of aspirin from 81 mg tablets</td><td>324 ÷ 81</td><td><b>4 tablets</b></td></tr>
      <tr><td>A child weighs 44 lb. How many kilograms?</td><td>44 ÷ 2.2</td><td><b>20 kg</b></td></tr>
      <tr><td>15 mg/kg for a 20 kg child</td><td>15 × 20</td><td><b>300 mg</b></td></tr>
      <tr><td>0.3 mg of epinephrine from a 1 mg/mL vial</td><td>0.3 ÷ 1</td><td><b>0.3 mL</b></td></tr>
      </tbody></table></div>
      <p>Do not guess a child’s weight. Use a recent measured weight, a scale or a length-based tape.</p>` },

    { id: 'heart-drugs', h: 'Aspirin and nitroglycerin', html: `
      <p><b>Aspirin</b> stops platelets from clumping, so the clot grows more slowly. The patient must be able to chew. Do not give it to a child: it is linked to Reye syndrome, which harms the brain and liver.</p>
      <p><b>Nitroglycerin</b> relaxes blood vessels. Less blood returns to the heart, so the heart works less.</p>
      ${fig('pharmacology/nitro', 'Gloved hand holding a small brown bottle of nitroglycerin tablets', 'Light, heat and air weaken nitroglycerin. Keep it in its own closed bottle and check the date.', 'narrow')}
      <h3>Before each nitroglycerin dose</h3>
      <ol><li>Is it prescribed to this patient, and in date?</li>
      <li>Is the systolic high enough?</li>
      <li>Any drug for erectile dysfunction, such as sildenafil (Viagra) or tadalafil (Cialis), in the last 24 to 48 hours? Ask women as well as men.</li>
      <li>How many doses has the patient already taken?</li>
      <li>Is the patient sitting or lying down?</li></ol>
      <p>Wait 5 minutes, then recheck pain and blood pressure. If the pressure falls and the patient feels dizzy, lay them down. Expect a mild headache or a burning feeling under the tongue. If the usual dose no longer helps, suspect a heart attack.</p>
      <div class="conflict"><h3>Lowest systolic for nitroglycerin</h3>
      <p><b>On the exam:</b> do not give it under 90.</p>
      <p class="other">You may also see 100. A pulse under 50 or over 100 can also be a reason not to give it.</p></div>` },

    { id: 'epinephrine', h: 'Epinephrine', html: `
      <p>For anaphylaxis: <b>0.3 mg</b> for an adult or <b>0.15 mg</b> for a child, into the outer thigh.</p>
      <p>Epinephrine tightens blood vessels, which raises the pressure and shrinks swelling. It also opens the airways. In anaphylaxis nothing else does both.</p>
      ${fig('pharmacology/epi', 'EMT pressing an auto-injector against a seated patient’s outer thigh', 'Press firmly into the outer thigh at a right angle and hold for 3 seconds, or the time on the label.', 'narrow')}
      <ol><li>Check the date and look at the liquid. It should be clear.</li>
      <li>Make a fist around the device, tip down. Keep your thumb off both ends.</li>
      <li>Pull off the cap.</li>
      <li>Press the tip firmly into the outer thigh and hold it.</li>
      <li>Put it straight into a sharps container.</li>
      <li>Record the time and recheck breathing, pulse and blood pressure.</li></ol>
      <p>A fast pulse, shaking and anxiety are expected. The effect is short, so call for advanced life support.</p>
      <div class="conflict"><h3>Second epinephrine dose</h3>
      <p><b>On the exam:</b> repeat once if there is no improvement after 5 minutes.</p>
      <p class="other">Some protocols repeat every 5 to 15 minutes as needed, and some do not repeat. At work, follow your protocol or medical control.</p>
      <h3>Epinephrine with heart disease or high blood pressure</h3>
      <p><b>On the exam:</b> give it in true anaphylaxis. Nothing rules it out.</p>
      <p class="other">You may also see these listed as reasons not to give it.</p></div>` },

    { id: 'breathing-drugs', h: 'Albuterol, ipratropium and inhalers', html: `
      <p>A daily controller inhaler will not help an attack.</p>
      <div class="pair"><div><h3>Rescue</h3><ul><li>Albuterol (Proventil, Ventolin)</li><li>Levalbuterol (Xopenex)</li><li>Ipratropium (Atrovent), often with albuterol</li></ul><p>Works in minutes. Use in an attack.</p></div>
      <div><h3>Controller</h3><ul><li>Fluticasone</li><li>Budesonide (Pulmicort)</li><li>Beclomethasone (Qvar)</li></ul><p>Taken every day. No use in an attack.</p></div></div>
      <div class="trio">
      ${fig('pharmacology/inhaler', 'Red metered-dose inhaler', 'Metered-dose inhaler.')}
      ${fig('pharmacology/spacer', 'Inhaler fitted to a clear plastic chamber', 'A spacer stops the spray landing in the mouth. Good for children.')}
      ${fig('pharmacology/nebulizer', 'Patient breathing mist from a handheld nebulizer', 'A nebulizer needs less coordination and suits a worse attack.')}
      </div>
      <h3>Helping with an inhaler</h3>
      <ol><li>Check the name, the date and the number of doses already taken.</li>
      <li>Shake it well.</li>
      <li>Take the oxygen mask off and have the patient breathe out fully.</li>
      <li>The patient presses the inhaler while starting to breathe in, slowly and deeply.</li>
      <li>Have the patient hold the breath for as long as is comfortable.</li>
      <li>Put the oxygen back on and reassess. Wait 3 to 5 minutes before another dose.</li></ol>
      <p>A patient who is too tired or too sleepy to use an inhaler needs ventilation.</p>
      <p><b>Nebulizer flow:</b> about 6 L/min, until you see a steady mist.</p>` },

    { id: 'naloxone', h: 'Naloxone', html: `
      <p>The goal is <b>good breathing</b>, not a fully awake patient.</p>
      <p>An opioid overdose kills by stopping the breathing. Look for slow or absent breathing, pinpoint pupils and an unresponsive patient.</p>
      <div class="critical"><p><b>Ventilate first.</b> Start the bag-mask device at once and keep going while your partner prepares naloxone. If you have no naloxone, ventilation alone can keep the patient alive.</p></div>
      <div class="pair">
      ${fig('pharmacology/atomizer', 'Syringe with a soft cone-shaped atomizer tip', 'The atomizer turns the liquid into a mist. Never use a needle.')}
      ${fig('pharmacology/naloxone', 'Gloved hands giving a nasal spray to a patient lying down', 'Aim up and slightly outward, half the dose in each nostril.')}
      </div>
      <ul><li>Adult: 2 mg, 1 mg in each nostril. Child: 1 mg, 0.5 mg in each nostril.</li>
      <li>It may be repeated once after 5 minutes if breathing is no better.</li>
      <li>Ask whether a bystander already gave some.</li>
      <li>It can wear off before the opioid does. Watch for breathing to slow again.</li>
      <li>In a person who depends on opioids it can bring on severe withdrawal, vomiting or violence. Give enough to restore breathing.</li></ul>` },

    { id: 'glucose', h: 'Oral glucose', html: `
      ${fig('pharmacology/glucose', 'Tube of glucose gel beside a bottle of glucose tablets', 'Glucose gel goes between the cheek and gum.', 'narrow')}
      <p>The brain can use only glucose, so low blood sugar looks like confusion, sweating, odd behavior or a seizure.</p>
      <p><b>Three questions first:</b> Is the glucose low? Is the patient awake enough to follow a command? Can the patient swallow? If any answer about the airway is no, give nothing by mouth. Protect the airway and call for advanced life support.</p>
      <p>Alertness can change from one minute to the next. Give a little at a time and keep suction close.</p>` },

    { id: 'oxygen', h: 'Oxygen', html: `
      <div class="tw"><table><thead><tr><th>Device</th><th>Flow</th><th>Oxygen</th><th>For</th></tr></thead><tbody>
      <tr><th>Nasal cannula</th><td>1 to 6 L/min</td><td>Up to 44%</td><td>Mild need</td></tr>
      <tr><th>Nonrebreathing mask</th><td>10 to 15 L/min</td><td>Up to 90%</td><td>Breathing well enough, but in distress or shock</td></tr>
      <tr><th>Bag-mask</th><td>15 L/min</td><td>Nearly 100%</td><td>Not breathing well enough</td></tr>
      </tbody></table></div>
      <p>With normal breathing and a good SpO₂, extra oxygen does not help and may harm. In a <b>heart attack</b>, give it under 90%, or for shortness of breath or shock. In a <b>stroke</b>, give it under 94% or for trouble breathing. With long-standing <b>COPD</b>, aim for 88 to 92%. If you doubt the reading, give oxygen. Never hold oxygen back from a patient in distress because of COPD.</p>
      <p>Oxygen does not burn, but it makes other things burn faster. Keep flames, sparks and cigarettes away.</p>` },

    { id: 'home-medicines', h: 'What a patient’s own medicines tell you', html: `
      <div class="tw"><table style="min-width:620px"><thead><tr><th>You find</th><th>It suggests</th><th>Watch for</th></tr></thead><tbody>
      <tr><th>Metoprolol, atenolol</th><td>High blood pressure, heart disease</td><td>No fast pulse in shock</td></tr>
      <tr><th>Amlodipine, diltiazem</th><td>High blood pressure, fast rhythms</td><td>No fast pulse in shock</td></tr>
      <tr><th>Warfarin, apixaban (Eliquis), rivaroxaban (Xarelto)</th><td>Clots, irregular rhythm, stroke</td><td>Heavy bleeding, bleeding in the brain</td></tr>
      <tr><th>Clopidogrel (Plavix), daily aspirin</th><td>Heart attack, stent, stroke</td><td>Bleeding</td></tr>
      <tr><th>Insulin, glimepiride</th><td>Diabetes</td><td>Low blood sugar</td></tr>
      <tr><th>Fentanyl patch</th><td>Long-term pain</td><td>Slow breathing</td></tr>
      </tbody></table></div>
      <p>Bring the bottles or a list. Ask which ones the patient <em>really</em> takes: about half of all prescriptions are not taken correctly. Ask about store-bought pills, herbs and street drugs too, and explain that you only want to treat them safely.</p>` },

    { id: 'errors', h: 'If you make an error', html: `
      <ol><li>Care for the patient first.</li><li>Tell medical control right away.</li><li>Follow your protocol.</li><li>Document exactly what happened, honestly.</li><li>Talk with your supervisor or medical director.</li></ol>
      <div class="tw"><table><thead><tr><th>Type of error</th><th>Example</th></tr></thead><tbody>
      <tr><th>Rules-based</th><td>Giving a drug outside your scope</td></tr>
      <tr><th>Knowledge-based</th><td>Choosing the wrong drug</td></tr>
      <tr><th>Skills-based</th><td>Using the equipment the wrong way</td></tr></tbody></table></div>
      <p>Good light, less noise and a pause to ask “Why am I giving this?” prevent most errors.</p>` }
  ]
});
