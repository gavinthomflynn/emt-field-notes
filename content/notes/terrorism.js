addNotes('terrorism', {
  sections: [
    { id: 'scene', h: 'Recognize it and stay safe', html: `
      <p><b>CBRNE:</b> chemical, biologic, radiologic, nuclear, explosive.</p>
      <p><b>Think about it when you notice:</b></p>
      <ul><li>Several patients with the same symptoms (strongest clue)</li><li>Words such as “everyone is passing out” or “I heard a bang”</li><li>A symbolic, crowded or government place</li><li>A special date, or recent threats</li></ul>
      ${fig('terrorism/staging', 'Ambulance and police officer on a closed city street', 'Wait at a safe distance until police secure the scene.', 'narrow')}
      <ol><li>Stay 1 to 2 blocks away, uphill and upwind. Do not get blocked in.</li><li>Tell dispatch: what happened, how many patients, safe route, what you need. Ask for hazmat early.</li><li>Take command, or check in.</li><li>Keep looking around. Wind and danger change.</li></ol>
      <div class="critical"><h3>Second device</h3><p>A second bomb can be waiting for responders. Touch no bags or packages. See one? Leave, keep others away, report it.</p></div>
      <p><b>Contamination:</b> the agent is on you. <b>Cross-contamination:</b> you got it from a patient who was not cleaned.</p>
      <p><a href="#/notes/incident/zones">Zones and protective suits</a>. <a href="#/notes/incident/start">Triage</a>.</p>` },

    { id: 'chemical', h: 'Chemical agents', html: `
      <p><b>No care before decontamination.</b> With cyanide, the pulse oximeter can look normal.</p>
      <div class="tw"><table style="min-width:720px"><thead><tr><th>Type</th><th>Examples</th><th>Signs</th><th>Onset</th><th>Care after decontamination</th></tr></thead><tbody>
      <tr><th>Nerve</th><td>Sarin, soman, tabun, VX</td><td>Tiny pupils, fluids everywhere, twitching, seizures, no breathing</td><td>At once</td><td>Airway, suction, ventilation, antidote kit</td></tr>
      <tr><th>Blister</th><td>Sulfur mustard</td><td>Red skin, large blisters, eye pain, hoarse voice</td><td>4 to 6 hours</td><td>Airway, burn care, burn center</td></tr>
      <tr><th>Blister</th><td>Lewisite, phosgene oxime</td><td>Strong pain, gray skin, blisters</td><td>At once</td><td>The same</td></tr>
      <tr><th>Lung</th><td>Chlorine</td><td>Bleach smell, choking, cough, stridor</td><td>At once</td><td>Out of the gas, oxygen, rest, sit up</td></tr>
      <tr><th>Lung</th><td>Phosgene</td><td>Cut grass smell, few signs at first, then fluid in the lungs</td><td>Hours</td><td>The same. Transport even if well</td></tr>
      <tr><th>Cyanide</th><td>Hydrogen cyanide</td><td>Gasping, fast breathing, flushed skin, seizures, coma</td><td>Seconds to minutes</td><td>Clothing off, oxygen, bag-mask, fast transport, antidote by ALS</td></tr></tbody></table></div>
      <p>Never sniff the air to identify a gas. Many people cannot smell these gases.</p>
      <h3>Nerve agents</h3>
      <p>They act like strong pesticides. The body cannot switch off its “rest and digest” signals.</p>
      <div class="tw"><table><thead><tr><th>DUMBELS</th><th>Sign</th></tr></thead><tbody>
      <tr><th>D</th><td>Diarrhea</td></tr><tr><th>U</th><td>Urination</td></tr>
      <tr><th>M</th><td>Miosis (tiny pupils), muscle weakness</td></tr>
      <tr><th>B</th><td>Slow heart, tight and wet airways</td></tr>
      <tr><th>E</th><td>Vomiting (emesis)</td></tr><tr><th>L</th><td>Tears (lacrimation)</td></tr>
      <tr><th>S</th><td>Seizures, saliva, sweat</td></tr></tbody></table></div>
      ${fig('terrorism/vx', 'White dot on a one-cent coin', 'A deadly amount of VX on a cent. It stays on surfaces for weeks.', 'narrow')}
      <ul><li><b>Antidote kit (DuoDote):</b> atropine 2.1 mg and pralidoxime 600 mg in one injection. Use it only if your protocol allows. More than one may be needed.</li>
      <li>The seizures do not stop without the antidote.</li>
      <li>Clothing keeps giving off sarin. Remove it before the patient enters the ambulance.</li></ul>
      <p>Compare: <a href="#/notes/toxicology/opioid">opioids</a> also cause tiny pupils, but the patient is dry and sleepy.</p>
      <h3>Cyanide</h3>
      <p>Also comes from burning plastic and carpets in house fires. The oxygen is in the blood, but the cells cannot use it. No mouth-to-mouth or mouth-to-mask breaths.</p>` },

    { id: 'biologic', h: 'Biologic agents', html: `
      <p>Germs work slowly, over days.</p>
      <p>Often begin like the flu. Clue: many sick people from one area, or a strange season.</p>
      <div class="tw"><table style="min-width:720px"><thead><tr><th>Disease</th><th>From person to person?</th><th>First signs after</th><th>What you see</th></tr></thead><tbody>
      <tr><th>Smallpox (virus)</th><td><b>High</b></td><td>7 to 17 days</td><td>High fever, then blisters all at the <b>same stage</b>, face, arms and legs first</td></tr>
      <tr><th>Hemorrhagic fever, such as Ebola (virus)</th><td>Moderate, body fluids</td><td>4 to 21 days</td><td>Fever, weakness, then bleeding inside and outside</td></tr>
      <tr><th>Inhaled anthrax (bacteria)</th><td>No</td><td>1 to 6 days</td><td>Like a cold, then shock and breathing failure</td></tr>
      <tr><th>Pneumonic plague (bacteria)</th><td><b>High</b></td><td>2 to 3 days</td><td>Lung infection, short of breath</td></tr>
      <tr><th>Botulism (toxin)</th><td>No</td><td>1 to 5 days</td><td>Drooping eyelids, double vision, weakness from <b>head to feet</b>, breathing stops</td></tr>
      <tr><th>Ricin (toxin)</th><td>No</td><td>4 to 24 hours</td><td>Swallowed: vomiting, bloody diarrhea. Inhaled: cough, fluid in the lungs</td></tr></tbody></table></div>
      ${fig('terrorism/castor', 'Shiny brown speckled castor beans', 'Castor beans: the source of ricin.', 'narrow')}
      <ul><li>Anthrax on the skin: black sore. Cover it with a dry sterile dressing.</li>
      <li>Bubonic plague: large swollen lymph nodes. Spread by fleas.</li>
      <li>Care: standard precautions, respirator, airway, oxygen, ventilation, transport. Tell the hospital early.</li>
      <li>Unknown powder: leave it to the hazmat team.</li></ul>
      <p>The national stockpile can send medicine anywhere in the country within <b>12 hours</b>. EMTs may help at distribution points.</p>` },

    { id: 'radiation', h: 'Radiation', html: `
      <div class="pair">${fig('terrorism/alpha', 'Alpha rays stopped by a newspaper', '<b>Alpha:</b> stopped by paper or skin. Dangerous if inhaled or swallowed')}${fig('terrorism/beta', 'Beta rays stopped by clothing', '<b>Beta:</b> stopped by a layer of clothing')}</div>
      <div class="pair">${fig('terrorism/gamma', 'Gamma rays passing through a man to a wall', '<b>Gamma:</b> goes through the body. Needs lead or thick concrete')}${fig('terrorism/neutron', 'Neutron rays passing through a man and into a wall', '<b>Neutron:</b> strongest. Needs several feet of concrete')}</div>
      <p><b>Dirty bomb:</b> a normal bomb with radioactive material. The <b>explosion</b> does most of the harm, and fear does the rest.</p>
      <div class="tw"><table><thead><tr><th>Amount</th><th>Signs</th></tr></thead><tbody>
      <tr><th>Low</th><td>Nausea, vomiting, diarrhea, dizziness, headache</td></tr>
      <tr><th>Moderate</th><td>Mild burns, hair loss, weak immune system</td></tr>
      <tr><th>Severe</th><td>Deep burns, death</td></tr></tbody></table></div>
      <h3>Protect yourself</h3>
      <ul><li><b>Time:</b> as short as possible.</li><li><b>Distance:</b> as far as possible.</li><li><b>Shielding:</b> thick concrete between you and the source.</li></ul>
      <p>A patient who was near radiation but has no material on the body does not make others radioactive. Decontaminate first when there is dust or liquid. Then airway, breathing, circulation, burns and injuries.</p>` },

    { id: 'attack', h: 'Bombs and shootings', html: `
      <p>After a shooting, once you are safe, <b>stop the bleeding first</b>.</p>
      <p>Bombs are the weapon used most often. <a href="#/notes/trauma/blast">Four kinds of blast injury</a>. The <b>ears</b> are hurt most easily, <b>lung</b> injury kills most often.</p>
      <h3>Active shooter: THREAT</h3>
      <div class="tw"><table><tbody>
      <tr><th>T</th><td>Threat stopped (police)</td></tr>
      <tr><th>H</th><td><b>Hemorrhage control</b></td></tr>
      <tr><th>RE</th><td>Rapid extrication to safety</td></tr>
      <tr><th>A</th><td>Assessment</td></tr>
      <tr><th>T</th><td>Transport</td></tr></tbody></table></div>
      <p>Some EMS teams go in with police, but only with special training, protection and a local plan. Otherwise you wait.</p>
      <p>A suspected attacker gets the same care as every other patient.</p>` }
  ]
});
