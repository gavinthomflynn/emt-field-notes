addNotes('soft-tissue', {
  sections: [
    { id: 'closed', h: 'Closed injuries', html: `
      ${fig('soft-tissue/skin', 'Cross section of skin with epidermis, dermis and subcutaneous tissue labeled', 'Skin keeps germs out, keeps water in and controls temperature.')}
      <div class="tw"><table><thead><tr><th>Injury</th><th>What it is</th></tr></thead><tbody>
      <tr><th>Contusion</th><td>Bruise. Small vessels leak under whole skin</td></tr>
      <tr><th>Hematoma</th><td>A pool of blood from a larger vessel</td></tr>
      <tr><th>Crush injury</th><td>Heavy force damages deep tissue. Skin may look fine</td></tr>
      <tr><th>Crush syndrome</th><td>Trapped more than about 4 hours. When freed, toxins flood the blood and the heart can stop. <b>Call ALS before release</b></td></tr>
      <tr><th>Compartment syndrome</th><td>Swelling in a tight space cuts off blood flow. <b>Pain much worse than the injury looks</b>, firm limb, pain on stretching. Lost pulse is late</td></tr></tbody></table></div>
      <h3>RICES</h3>
      <p>Rest, ice, compression, elevation, splint. Then watch for shock, because a bruise can hide heavy bleeding.</p>` },

    { id: 'open', h: 'Open wounds', html: `
      <div class="trio whole">${fig('soft-tissue/abrasion', 'Drawing of scraped skin', 'Abrasion: scraped')}${fig('soft-tissue/laceration', 'Drawing of cut skin', 'Laceration: cut')}${fig('soft-tissue/avulsion', 'Drawing of a torn flap of skin', 'Avulsion: torn flap')}</div>
      ${fig('soft-tissue/puncture', 'Drawing of an object piercing the skin', 'Penetrating: small hole, deep damage', 'narrow')}
      <div class="tw"><table><thead><tr><th>Wound</th><th>Care</th></tr></thead><tbody>
      <tr><th>Any open wound</th><td>Stop the bleeding, cover with a sterile dressing, splint</td></tr>
      <tr><th>Avulsion</th><td>Lay a clean flap back in place. Never cut it off</td></tr>
      <tr><th>Amputation</th><td>Stop the bleeding first. Then find the part. See <a href="#/notes/orthopaedic/limb">Orthopaedic injuries</a></td></tr>
      <tr><th>High-pressure injection</th><td>Tiny hole in a finger, severe damage inside. Needs a surgeon now</td></tr>
      <tr><th>Animal bite</th><td>Animal secured first. Dry dressing, splint, transport, report. Think of rabies</td></tr>
      <tr><th>Human bite</th><td>Very high infection risk. A cut on a fist from a tooth is a bite</td></tr></tbody></table></div>
      <p>Bleeding control in full: <a href="#/notes/bleeding/control">Bleeding</a>.</p>` },

    { id: 'special-wounds', h: 'Wounds with special rules', html: `
      <p>Never push organs back in. An open neck, chest or upper back wound needs an <b>occlusive dressing</b> to keep air out.</p>
      <h3>Evisceration</h3>
      <div class="pair">${fig('soft-tissue/cover1', 'Moist dressing being placed over exposed organs', '1. Moist sterile dressing. Do not touch or replace the organs')}${fig('soft-tissue/cover2', 'Airtight dressing taped over the abdomen on four sides', '2. Airtight cover taped on all four sides')}</div>
      <p>Keep the patient warm. Bend the knees if the legs and spine are not hurt.</p>
      <h3>Impaled object</h3>
      ${steps([['soft-tissue/impaled1', 'Object impaled in the upper chest with clear dressing around it', 'Leave it in. Hold the body part still.'],
        ['soft-tissue/impaled2', 'Bulky dressings packed around the object', 'Control bleeding. Pack bulky dressings around the object.'],
        ['soft-tissue/impaled3', 'Rigid cup taped over the object', 'Tape something rigid over it so that nothing can bump it.']])}
      <div class="critical"><h3>The only two reasons to remove it</h3><p>It is in the <b>cheek or mouth and blocks the airway</b>, or it stops you from doing <b>CPR</b>.</p></div>
      <h3>Open neck wound</h3>
      ${fig('soft-tissue/neck', 'EMT placing an airtight dressing on a neck wound', 'Airtight dressing and pressure. Never press both sides at once.', 'narrow')}
      <p>An open neck vein can suck in air and stop the heart (<b>air embolism</b>).</p>` },

    { id: 'burn-depth', h: 'How deep is the burn?', html: `
      ${fig('soft-tissue/depth', 'Drawing of superficial, partial and full-thickness burns side by side', 'From left: superficial, partial, full thickness')}
      <div class="tw"><table style="min-width:640px"><thead><tr><th></th><th>Superficial (first degree)</th><th>Partial (second degree)</th><th>Full (third degree)</th></tr></thead><tbody>
      <tr><th>Layers</th><td>Epidermis</td><td>Epidermis and part of dermis</td><td>All skin, maybe fat, muscle, bone</td></tr>
      <tr><th>Look</th><td>Red, dry</td><td>Moist, red or mottled, <b>blisters</b></td><td>Dry, leathery, white, brown or charred</td></tr>
      <tr><th>Pain</th><td>Yes</td><td>Severe</td><td>May have none in the center</td></tr>
      <tr><th>Example</th><td>Sunburn</td><td>Hot water</td><td>Long contact with flame</td></tr></tbody></table></div>` },

    { id: 'burn-size', h: 'How big is the burn?', html: `
      <p>Count only <b>partial and full thickness</b>. The patient’s palm with fingers is 1%.</p>
      <p><b>Rule of nines.</b> Percent of body surface:</p>
      <div class="tw"><table><thead><tr><th>Part</th><th>Adult</th><th>Child</th><th>Infant</th></tr></thead><tbody>
      <tr><th>Head and neck</th><td><b>9</b></td><td>12</td><td><b>18</b></td></tr>
      <tr><th>Each arm</th><td>9</td><td>9</td><td>9</td></tr>
      <tr><th>Front of the trunk</th><td>18</td><td>18</td><td>18</td></tr>
      <tr><th>Back of the trunk</th><td>18</td><td>18</td><td>18</td></tr>
      <tr><th>Each leg</th><td><b>18</b></td><td>16.5</td><td><b>13.5</b></td></tr>
      <tr><th>Genitals</th><td>1</td><td>1</td><td>1</td></tr></tbody></table></div>
      <p><b>Example.</b> Adult, blisters on the whole left arm and the front of the trunk: 9 + 18 = <b>27%</b>. Red skin on the back does not count.</p>
      <h3>Burns that need a burn center</h3>
      <ul><li>Any full-thickness burn</li><li>Partial thickness on 10% or more</li><li>Face, hands, feet, genitals or a joint</li><li>Airway or inhalation burn</li><li>Chemical, high-voltage or lightning burn</li><li>Burn with other trauma or serious illness</li><li>Any child of 14 or younger</li></ul>
      <div class="conflict"><h3>Burn center limits</h3>
      <p><b>On the exam:</b> partial thickness on 10% or more, or any full-thickness burn, goes to a burn center. A burn with major trauma goes to the trauma center first.</p>
      <p class="other">You may also see 20% partial thickness for ages 10 to 50, and 5% full thickness. Those limits are older.</p></div>` },

    { id: 'burn-care', h: 'Burn care', html: `
      ${steps([['soft-tissue/burn1', 'Two EMTs kneeling with a burned patient', 'Move to safety. Stop the burning with cool water. Remove hot clothes and jewelry.'],
        ['soft-tissue/burn2', 'EMTs giving care to a seated burn patient', 'Give high-flow oxygen. Keep checking the airway.'],
        ['soft-tissue/burn3', 'EMTs covering a burn while the patient wears an oxygen mask', 'Estimate size and depth. Cover with a dry sterile dressing or clean sheet.'],
        ['soft-tissue/burn4', 'Burn patient on a stretcher covered with a blanket', 'Keep warm, treat for shock, transport.']])}
      <div class="tw"><table><thead><tr><th>Do</th><th>Do not</th></tr></thead><tbody>
      <tr><td>Cool for no more than 10 minutes</td><td>Use ice or very cold water</td></tr>
      <tr><td>Use a dry dressing on large burns</td><td>Leave wet sheets on a large burn</td></tr>
      <tr><td>Take off smoldering clothing and jewelry</td><td>Break blisters</td></tr>
      <tr><td>Cover with blankets</td><td>Use creams, butter or lotion</td></tr></tbody></table></div>
      <div class="critical"><h3>Airway burn</h3><p>Soot in the mouth or nose, singed nose hair, hoarse voice, stridor, black sputum, fire in a closed room. The airway can close within minutes. High-flow oxygen, ALS, fast transport.</p></div>
      <p><b>Shock in the first hour</b> is usually not from the burn. Look for bleeding or cyanide poisoning. Burns that go all the way around the chest can stop breathing. Around a limb, they cut off blood flow.</p>
      <p>Smoke gases: <a href="#/notes/toxicology/routes">Toxicology</a>.</p>` },

    { id: 'special-burns', h: 'Chemical, electrical and radiation burns', html: `
      <h3>Chemical</h3>
      <div class="pair">${fig('soft-tissue/brush', 'Gloved hand brushing dry powder off a man’s shoulder', 'Dry chemical: brush off first')}${fig('soft-tissue/flush', 'Drawing of rescuers flushing a patient under a shower', 'Then flush with plenty of water')}</div>
      <ul><li>Protect yourself. Take off the patient’s clothes, shoes, jewelry and glasses.</li>
      <li>Skin: keep flushing for 15 to 20 minutes, longer if it still burns.</li>
      <li>Eye: at least 20 minutes. Gentle stream from the inner corner outward, with the injured eye down.</li></ul>
      ${fig('soft-tissue/eye', 'EMT holding an eyelid open while flushing the eye', 'Hold the lid open. Keep flushing on the way.', 'narrow')}
      <h3>Electrical</h3>
      ${fig('soft-tissue/electric', 'Drawing of current passing from a small entrance wound through deep tissue to a wider exit wound', 'Small on the surface, large underneath')}
      <ol><li><b>Power off.</b> Do not touch the patient or a wire before that.</li><li>Pulse? If not, CPR and AED at once. The chance of success is good.</li><li>Look for <b>two wounds</b>: entrance and exit.</li><li>Dry dressings, splint, transport every patient.</li></ol>
      <p>Have an AED ready after a stun gun (Taser) was used. Treat the barbs as impaled objects unless local rules let you remove them.</p>
      <h3>Radiation</h3>
      <p>Less <b>time</b>, more <b>distance</b>, more <b>shielding</b>. A person who was only exposed is not radioactive. Dust on clothes or skin is contamination, so the hazmat team cleans the patient first.</p>` }
  ]
});
