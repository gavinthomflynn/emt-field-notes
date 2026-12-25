addNotes('environmental', {
  sections: [
    { id: 'heat-loss', h: 'How the body loses heat', html: `
      <div class="tw"><table><thead><tr><th>Way</th><th>Example</th><th>Stop it</th></tr></thead><tbody>
      <tr><th>Conduction</th><td>Lying on cold ground</td><td>Blanket underneath</td></tr>
      <tr><th>Convection</th><td>Wind</td><td>Shelter</td></tr>
      <tr><th>Evaporation</th><td>Wet clothes, sweat</td><td>Remove wet clothes, dry</td></tr>
      <tr><th>Radiation</th><td>Bare head in a cold room</td><td>Cover the head</td></tr>
      <tr><th>Respiration</th><td>Breathing cold air</td><td>Warm, humid oxygen</td></tr></tbody></table></div>
      <p><b>At risk:</b> infants (they cannot shiver well before 12 to 18 months), older adults, and people who are ill, injured, drunk or without shelter. It does not need to be freezing.</p>` },

    { id: 'hypothermia', h: 'Hypothermia', html: `
      <p>Handle the patient gently, or the heart may fibrillate. Nobody is dead until <b>warm and dead</b>. A core of 95°F is 35°C.</p>
      ${fig('environmental/touch', 'EMT feeling the skin of a patient’s abdomen with the back of the hand', 'Back of your bare hand on the abdomen. Cool there means the whole body is cold.', 'narrow')}
      <div class="tw"><table style="min-width:640px"><thead><tr><th></th><th>Mild</th><th>Moderate</th><th>Severe</th></tr></thead><tbody>
      <tr><th>Temperature</th><td>95 to 89.8°F</td><td>89.7 to 82.5°F</td><td>Below 82.4°F</td></tr>
      <tr><th>Mind</th><td>Alert, withdrawn</td><td>Confused, sleepy, clumsy</td><td>Unresponsive</td></tr>
      <tr><th>Shivering</th><td><b>Yes</b></td><td><b>Stops</b></td><td>None, stiff</td></tr>
      <tr><th>Pulse, breathing</th><td>Fast</td><td>Slow</td><td>Very slow or not found</td></tr>
      <tr><th>Care</th><td>Warm room, dry blankets. Warm sweet drink if alert and allowed</td><td colspan="2">Prevent more loss, heat packs over cloth at neck, armpits and groin, <b>very gentle</b>, transport</td></tr></tbody></table></div>
      <div class="conflict"><h3>Hypothermia temperatures</h3>
      <p><b>On the exam:</b> below 95°F is hypothermia. Shivering stops as it becomes moderate, near 90°F. Learn the signs more than the numbers.</p>
      <p class="other">You may also see moderate as 93.2 to 86°F and severe as below 86°F.</p></div>
      <ul><li>Remove wet clothing. Cut it off instead of pulling.</li><li>No walking, no massage, no coffee, tobacco or alcohol.</li><li>Undressing in the cold is a sign of severe hypothermia.</li>
      <li>No pulse and no breathing after up to 60 seconds: CPR and AED.</li></ul>` },

    { id: 'local-cold', h: 'Frostnip, trench foot, frostbite', html: `
      <p>Do not rub frostbite and do not break blisters. Do not thaw it if it could freeze again.</p>
      <div class="pair">${fig('environmental/fingers', 'Dark, swollen frostbitten fingers', 'Frostbite: tissue is frozen')}${fig('environmental/frostbite', 'Two red, swollen hands', 'Frostbitten hands are hard or waxy to the touch')}</div>
      <div class="tw"><table style="min-width:640px"><thead><tr><th></th><th>Clue</th><th>Care</th></tr></thead><tbody>
      <tr><th>Frostnip</th><td>Pale, numb ear, nose or finger. Not frozen deep</td><td>Warm it with skin contact</td></tr>
      <tr><th>Immersion (trench) foot</th><td>Long time in cold water. Pale, wrinkled, numb</td><td>Remove wet boots, warm slowly, dry sterile dressing</td></tr>
      <tr><th>Frostbite</th><td><b>Hard, waxy</b>, white or mottled, blisters</td><td>Remove jewelry, loose dry sterile dressing, between fingers too. No walking on it. No heat</td></tr></tbody></table></div>
      <div class="conflict"><h3>Rewarming frostbite</h3>
      <p><b>On the exam:</b> do not rewarm it in the field. Cover it with a loose, dry sterile dressing and transport.</p>
      <p class="other">Some protocols allow warm water on a long transport, with medical direction and no chance of refreezing. You may see 98.6 to 102°F or 104 to 105°F. It hurts a lot.</p></div>` },

    { id: 'heat', h: 'Heat', html: `
      <div class="tw"><table style="min-width:640px"><thead><tr><th></th><th>Heat cramps</th><th>Heat exhaustion</th><th>Heatstroke</th></tr></thead><tbody>
      <tr><th>Mind</th><td>Clear</td><td>Clear, dizzy</td><td><b>Confused</b>, seizures, unresponsive</td></tr>
      <tr><th>Skin</th><td>Warm, sweaty</td><td>Cool, pale, clammy</td><td><b>Hot</b>, usually dry, may be sweaty after exercise</td></tr>
      <tr><th>Temperature</th><td>Normal</td><td>Normal or raised</td><td>Above 104°F (40°C)</td></tr>
      <tr><th>Care</th><td>Rest, cool place, water</td><td>Cool place, loosen clothes, fan, lie down. Water if fully alert and not nauseated</td><td><b>Rapid cooling</b>, oxygen, check glucose, transport</td></tr></tbody></table></div>
      ${fig('environmental/icebath', 'Person being cooled in a tub of ice water', 'Ice bath: the best treatment for heatstroke', 'narrow')}
      <h3>Ways to cool</h3>
      <ol><li>Ice bath, or a tarp with ice water.</li><li>Sheets soaked in ice water, changed often.</li><li>Spray and fan, cold air conditioning.</li></ol>
      <p>Stop near <b>102°F (39°C)</b>. Shivering makes heat, so do not overcool. No salt tablets. Nauseated: on the left side.</p>` },

    { id: 'drowning', h: 'Drowning', html: `
      ${fig('environmental/rescue', 'Drawings of reaching, throwing, rowing and swimming to a person in the water', 'Reach, throw, row, and only if you are trained: go.', 'narrow')}
      <ul><li>Ventilation comes first. Begin in the water if you can do so safely.</li><li>No pulse: CPR and AED. Dry the chest.</li><li>Expect vomiting. Suction and turn as a unit.</li>
      <li>Treat hypothermia. Cold water can protect the brain, so many systems continue for up to 1 hour.</li>
      <li>Everyone goes to the hospital. The lungs can fail later.</li>
      <li>Spinal care for a dive, a fall, weakness or numbness.</li></ul>
      <h3>Possible spine injury in the water</h3>
      ${steps([['environmental/water1', 'Two rescuers turning a person in the water', 'Turn face up, moving the whole upper body as one.'],
        ['environmental/water2', 'Rescuers holding the head and giving breaths', 'Hold the head. Start breaths at once.'],
        ['environmental/water3', 'Board being floated under the person', 'Float a board under the patient.'],
        ['environmental/water4', 'Person strapped to a board in the water', 'Secure to the board, head last.'],
        ['environmental/water5', 'Rescuers lifting the board out of the water', 'Lift out.'],
        ['environmental/water6', 'Person covered with a blanket on land', 'Dry, cover, oxygen. CPR if needed.']])}` },

    { id: 'pressure', h: 'Diving and altitude', html: `
      <div class="tw"><table style="min-width:640px"><thead><tr><th></th><th>Air embolism</th><th>Decompression sickness (the bends)</th></tr></thead><tbody>
      <tr><th>Why</th><td>Held breath on the way up. Lung tears</td><td>Came up too fast, dived too long or too often. Nitrogen bubbles</td></tr>
      <tr><th>When</th><td><b>At once</b></td><td><b>Hours</b> later</td></tr>
      <tr><th>Signs</th><td>Pink froth, chest pain, blotchy skin, paralysis, coma</td><td>Severe joint and belly pain, bends over</td></tr>
      <tr><th>Care</th><td colspan="2">High-flow oxygen, BLS, watch for pneumothorax, pressure (hyperbaric) chamber. Bring the dive computer. Avoid flying</td></tr></tbody></table></div>
      ${fig('environmental/chamber', 'Hyperbaric chamber', 'Hyperbaric chamber', 'narrow')}
      <p>For a suspected air embolism, lay the patient on the <b>left side</b>.</p>
      <p><b>On the way down:</b> squeeze pain in ears and sinuses.</p>
      <h3>Altitude</h3>
      <div class="tw"><table><thead><tr><th>Illness</th><th>Signs</th></tr></thead><tbody>
      <tr><th>Acute mountain sickness</th><td>Headache, nausea, poor sleep, tired</td></tr>
      <tr><th>HAPE (lungs)</th><td>Short of breath, crackles, pink sputum</td></tr>
      <tr><th>HACE (brain)</th><td>Throbbing headache, staggering, vomiting, collapse</td></tr></tbody></table></div>
      <p>Care for all: <b>go down</b>, oxygen, transport.</p>` },

    { id: 'lightning', h: 'Lightning', html: `
      <ol><li>Protect yourself. Move to shelter.</li><li><b>Reverse triage:</b> people in cardiac or respiratory arrest first. Those who are awake will most likely live.</li><li>Jaw thrust and spinal care, because muscles contract hard enough to break bones.</li><li>Breaths, CPR, AED.</li><li>Everyone goes to the hospital.</li></ol>
      <p>Lightning passes over the skin, so burns are usually shallow. Heart and nerves suffer most. A victim holds no charge and is safe to touch.</p>` },

    { id: 'bites', h: 'Spiders, snakes, ticks and sea life', html: `
      <div class="pair">${fig('environmental/widow', 'Black spider with a red hourglass mark', '<b>Black widow:</b> red hourglass. Muscle spasms, rigid belly')}${fig('environmental/recluse', 'Brown spider', '<b>Brown recluse:</b> violin mark. Painless at first, then a deep sore')}</div>
      <h3>Snakes</h3>
      <div class="pair">${fig('environmental/rattle', 'Rattlesnake', 'Rattlesnake (pit viper)')}${fig('environmental/copper', 'Copperhead', 'Copperhead (pit viper)')}</div>
      <div class="pair">${fig('environmental/cotton', 'Cottonmouth', 'Cottonmouth (pit viper)')}${fig('environmental/coral', 'Coral snake with red, yellow and black bands', 'Coral snake: red touches yellow')}</div>
      <div class="tw"><table><thead><tr><th></th><th>Pit viper</th><th>Coral snake</th></tr></thead><tbody>
      <tr><th>Bite</th><td>Two fang marks, burning pain</td><td>Small, often finger or toe</td></tr>
      <tr><th>Venom</th><td>Swelling and bruising in 5 to 10 minutes, bleeding</td><td>Paralysis after hours: eyes, then <b>breathing</b></td></tr></tbody></table></div>
      <ol><li>Get away from the snake. A photo is enough.</li><li>Calm, lying flat. Remove jewelry.</li><li>Clean gently. <b>No ice, no cutting, no sucking.</b></li><li>Splint the limb and keep it <b>below</b> the heart. A pressure bandage only if your protocol says so.</li><li>Mark the edge of the swelling and the time.</li><li>Nothing by mouth. Watch for shock and anaphylaxis. Call ahead for antivenom.</li></ol>
      <h3>Others</h3>
      <div class="pair">${fig('environmental/tick', 'Tick on skin', 'Tick: tweezers at the head, straight up')}${fig('environmental/lyme', 'Round red rash on a leg', 'Lyme disease: bull’s-eye rash')}</div>
      <ul><li><b>Bee:</b> scrape the stinger off with a card. Watch for <a href="#/notes/allergy/recognize">anaphylaxis</a>.</li>
      <li><b>Tick:</b> do not burn or smother it. Fever, headache and rash can come days later.</li>
      <li><b>Scorpion:</b> painful. Drooling, twitching or seizures are severe.</li>
      <li><b>Jellyfish:</b> no fresh water. Scrape off tentacles with a card, then vinegar if your protocol allows.</li>
      <li><b>Stingray, sea urchin, spiny fish:</b> hot water for 30 minutes.</li></ul>` }
  ]
});
