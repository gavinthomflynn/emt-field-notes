addNotes('toxicology', {
  sections: [
    { id: 'approach', h: 'Approach any poisoning', html: `
      <p>Do not enter if you suspect a toxic gas. Poison Help: <b>1-800-222-1222</b>.</p><p>Acting drunk? Check glucose and look for a head injury.</p>
      <ol><li>Is it safe? Look for odors, warning notes, needles and more than one sick person.</li>
      <li>Move the patient out of the poison, or have trained rescuers do it. Decontaminate.</li>
      <li>Airway, breathing, circulation. Have suction ready.</li>
      <li>Find out what it was, then call the poison center or medical control.</li>
      <li>Transport with the containers, labels or a photo of the plant.</li></ol>
      <h3>Ask</h3>
      <ul><li><b>What</b> was it, and <b>how much</b>?</li><li><b>When</b>, and all at once or over time?</li><li>Has anyone tried to treat it?</li><li>How much does the patient <b>weigh</b>?</li></ul>
      <p>A patient who is alert now may not stay that way. Recheck every 5 minutes after a harmful dose.</p>
      <p>Do not judge. Always ask, calmly, whether the patient meant to harm themselves.</p>` },

    { id: 'routes', h: 'How poisons get in', html: `
      <p>With carbon monoxide, SpO₂ <b>can look normal</b>.</p>
      <div class="pair">${fig('toxicology/inhaled', 'Person sniffing rubber cement', 'Inhaled')}${fig('toxicology/absorbed', 'White powder on a hand and forearm', 'Absorbed')}${fig('toxicology/ingested', 'Pills spilled from a bottle', 'Ingested: over 80% of poisonings')}${fig('toxicology/injected', 'Person injecting into an arm', 'Injected')}</div>
      <div class="tw"><table style="min-width:620px"><thead><tr><th>Route</th><th>Do</th><th>Remember</th></tr></thead><tbody>
      <tr><th>Inhaled</th><td>Fresh air, oxygen, transport</td><td>Lung damage can appear hours later</td></tr>
      <tr><th>Absorbed</th><td>Remove clothing. Brush off powder, then flush 15 to 20 minutes</td><td>Some chemicals react with water</td></tr>
      <tr><th>Ingested</th><td>Suction pill pieces. Charcoal if ordered</td><td>Look for burns around the mouth</td></tr>
      <tr><th>Injected</th><td>Oxygen if needed, remove rings, transport</td><td>It cannot be diluted or removed</td></tr></tbody></table></div>
      ${fig('toxicology/eyes', 'Flushing chemicals from the eyes with water from a nasal cannula', 'Flush from the nose outward, so the other eye stays clean.')}
      <p><b>Carbon monoxide</b> has no smell or color. Think of it when several people have headaches, often in winter with a heater running in a closed space. Give high-flow oxygen.</p>
      <p><b>Hydrogen sulfide</b> smells of rotten eggs, but high or long exposure can stop people from smelling it. A closed car with a warning note and buckets is a danger to you. Stay back and call hazmat.</p>` },

    { id: 'toxidromes', h: 'Match the signs to the drug', html: `
      <div class="tw"><table style="min-width:760px"><thead><tr><th>Group</th><th>Pupils</th><th>Vital signs</th><th>Clues</th><th>Examples</th></tr></thead><tbody>
      <tr><th>Opioid</th><td><b>Pinpoint</b></td><td>Slow breathing, low pressure</td><td>Sleepy or unresponsive, blue</td><td>Heroin, fentanyl, oxycodone</td></tr>
      <tr><th>Stimulant (sympathomimetic)</th><td><b>Wide</b></td><td>Fast pulse, high pressure, hot</td><td>Agitated, paranoid, <b>sweaty</b>, seizures</td><td>Cocaine, meth, MDMA</td></tr>
      <tr><th>Sedative</th><td>Varies</td><td>Slow breathing, low pressure</td><td>Slurred speech, sleepy, looks drunk</td><td>Diazepam, barbiturates, alcohol</td></tr>
      <tr><th>Anticholinergic</th><td><b>Wide</b></td><td>Fast pulse, hot</td><td><b>Dry</b>, red skin, delirium</td><td>Diphenhydramine, atropine, jimsonweed</td></tr>
      <tr><th>Cholinergic</th><td><b>Pinpoint</b></td><td>Slow pulse</td><td><b>Wet</b>: SLUDGEM, wheezing</td><td>Organophosphate pesticide, nerve agent</td></tr></tbody></table></div>
      <h3>Two pairs that get mixed up</h3>
      <ul><li><b>Both have wide pupils and a fast pulse:</b> stimulants usually make the patient sweat. Anticholinergics leave the skin dry.</li>
      <li><b>Both have pinpoint pupils:</b> opioids slow everything. Cholinergics make everything leak.</li></ul>
      <h3>SLUDGEM</h3>
      <p><b>S</b>alivation and sweating, <b>L</b>acrimation (tears), <b>U</b>rination, <b>D</b>efecation, <b>G</b>astric upset, <b>E</b>mesis (vomiting), <b>M</b>iosis (small pupils) and muscle twitching.</p>
      <p>With a pesticide or nerve agent, decontaminate before transport and keep suctioning. Antidote kits hold atropine and pralidoxime.</p>` },

    { id: 'opioid', h: 'Opioid overdose', html: `
      <div class="critical"><h3>Breathing comes before the drug</h3><p>Slow breathing is what kills. Open the airway and ventilate with a bag-mask while someone prepares naloxone.</p></div>
      <ol><li>Open the airway, add an oral or nasal airway, and ventilate with oxygen.</li>
      <li>Check the pulse. No pulse means CPR and AED first.</li>
      <li>Give <b>naloxone</b> into the nose: adult <b>2 mg</b>, half in each nostril. Child <b>1 mg</b>, half in each nostril.</li>
      <li>Keep ventilating. Repeat once in 5 minutes if breathing is no better.</li>
      <li>Be ready to remove the oral airway, suction, and handle a patient who wakes up sick or angry.</li></ol>
      <p>The goal is good breathing, not a fully awake patient. Naloxone can wear off before the opioid does, so watch closely and transport.</p>
      <p>Naloxone does nothing for alcohol, sedatives or stimulants. Ask bystanders whether anyone gave it before you came.</p>
      <div class="conflict"><h3>Repeating naloxone</h3>
      <p><b>On the exam:</b> repeat after 5 minutes if breathing is no better.</p>
      <p class="other">You may also see 4 minutes. At work, follow your protocol.</p></div>` },

    { id: 'others', h: 'Other substances to know', html: `
      <div class="tw"><table style="min-width:640px"><thead><tr><th>Substance</th><th>Watch for</th><th>Do</th></tr></thead><tbody>
      <tr><th>Alcohol</th><td>Vomiting, slow breathing, low glucose, hidden injury</td><td>Airway, glucose, full exam</td></tr>
      <tr><th>Alcohol withdrawal (delirium tremens)</th><td>1 to 7 days after stopping: shaking, sweating, fever, hallucinations, seizures</td><td>Treat as life threatening. Calm voice, transport</td></tr>
      <tr><th>Inhalants</th><td>Sudden cardiac arrest with exertion, seizures</td><td>Keep the patient still. Carry them, do not walk them</td></tr>
      <tr><th>Cocaine</th><td>Chest pain, seizure, stroke, very high pressure</td><td>Calm, oxygen if needed, police if unsafe</td></tr>
      <tr><th>Hallucinogens, PCP</th><td>Fear, fast pulse, sudden violence</td><td>Calm voice. Never leave alone</td></tr>
      <tr><th>Tricyclic antidepressants</th><td>Looks fine, then seizure or cardiac arrest <b>within 30 minutes</b></td><td>ALS, rapid transport</td></tr>
      <tr><th>Acetaminophen</th><td>Few early signs, then liver failure days later</td><td>Transport even if well</td></tr>
      <tr><th>Aspirin</th><td><b>Ringing in the ears</b>, fast breathing, fever, vomiting</td><td>Transport</td></tr>
      <tr><th>Heart medicines</th><td>Abnormal pulse, low pressure. One pill can kill a small child</td><td>Poison center, ALS</td></tr>
      <tr><th>Methanol, antifreeze</th><td>Fast breathing, blindness, kidney failure</td><td>Transport</td></tr></tbody></table></div>
      ${fig('toxicology/lab', 'Glassware and chemical containers in an illegal drug laboratory', 'A drug lab can explode or poison you. Leave and call for help.')}` },

    { id: 'charcoal', h: 'Activated charcoal', html: `
      ${fig('toxicology/charcoal', 'Three bottles of activated charcoal', 'Charcoal binds some poisons in the stomach.')}
      <div class="tw"><table><tbody>
      <tr><th>Dose</th><td>1 g/kg. Usual adult 30 to 100 g, child 12.5 to 25 g</td></tr>
      <tr><th>When</th><td>Best within 1 hour, with an order from medical control</td></tr>
      <tr><th>How</th><td>Shake hard. Cover the cup and use a straw. Never force it</td></tr>
      <tr><th>Do not give</th><td>Cannot protect the airway. Acids, alkalis, cyanide, alcohols, iron, lithium, solvents</td></tr>
      <tr><th>Side effects</th><td>Vomiting, constipation, black stools</td></tr></tbody></table></div>` },

    { id: 'food', h: 'Food and plants', html: `
      <div class="tw"><table><thead><tr><th>Cause</th><th>Starts</th><th>Signs</th></tr></thead><tbody>
      <tr><th>Staph toxin (food left out)</th><td>2 to 12 hours</td><td>Sudden vomiting, diarrhea</td></tr>
      <tr><th>Salmonella</th><td>Within 72 hours</td><td>Vomiting, diarrhea, fever</td></tr>
      <tr><th>Botulism (badly canned food)</th><td>1 to 5 days</td><td><b>Blurred vision, weakness, trouble speaking and breathing</b></td></tr></tbody></table></div>
      <p>Two or more people sick from one meal? Bring some of the food.</p>
      ${fig('toxicology/jimsonweed', 'Jimsonweed plant with spiny seed pods', 'Jimsonweed causes anticholinergic poisoning.', 'narrow')}
      <p>You do not need to know every plant. Support the airway, call the poison center, and bring the plant or a photo. Chewed <b>dieffenbachia</b>, a common houseplant, can swell the airway.</p>` },

    { id: 'ages', h: 'Children and older adults', html: `
      <ul><li><b>Toddlers</b> find pills and cleaners at home. A single pill of some medicines is deadly, so take every report seriously.</li>
      <li><b>Teenagers</b> may have mixed drugs with alcohol, or meant to harm themselves.</li>
      <li><b>Older adults</b> may repeat a dose by mistake, take many medicines at once, and clear them more slowly.</li></ul>
      <p>More in <a href="#/notes/pediatrics/poisoning">Pediatrics</a> and <a href="#/notes/geriatrics/medicines">Geriatrics</a>.</p>` }
  ]
});
